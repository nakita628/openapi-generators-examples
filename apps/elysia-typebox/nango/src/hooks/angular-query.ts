import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function getCatalogProvidersQueryKey(
  options?: Parameters<typeof client.catalog.providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalog', '/catalog/providers', keyArgs] as const
}

export function getCatalogProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalog.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.catalog.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.catalog.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogProvidersQueryKey>
  >({
    queryKey: getCatalogProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalog.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCatalogProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalog.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalog.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalog.providers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCatalogProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCatalogProvidersProviderQueryKey(
  params: Parameters<typeof client.catalog.providers>[0],
) {
  return ['catalog', '/catalog/providers/{provider}', params] as const
}

export function getCatalogProvidersProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: Parameters<ReturnType<typeof client.catalog.providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogProvidersProviderQueryKey>
  >({
    queryKey: getCatalogProvidersProviderQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalog
        .providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCatalogProvidersProvider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.catalog.providers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogProvidersProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalog.providers>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCatalogProvidersProviderQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getCatalogProvidersProviderFunctionsQueryKey(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: Parameters<ReturnType<typeof client.catalog.providers>['functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalog', '/catalog/providers/{provider}/functions', params, keyArgs] as const
}

export function getCatalogProvidersProviderFunctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: Parameters<ReturnType<typeof client.catalog.providers>['functions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogProvidersProviderFunctionsQueryKey>
  >({
    queryKey: getCatalogProvidersProviderFunctionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalog
        .providers(params)
        .functions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCatalogProvidersProviderFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.catalog.providers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogProvidersProviderFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalog.providers>['functions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCatalogProvidersProviderFunctionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getCatalogProvidersProviderFunctionsNameQueryKey(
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

export function getCatalogProvidersProviderFunctionsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  params2: Parameters<ReturnType<typeof client.catalog.providers>['functions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogProvidersProviderFunctionsNameQueryKey>
  >({
    queryKey: getCatalogProvidersProviderFunctionsNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalog
        .providers(params)
        .functions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCatalogProvidersProviderFunctionsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.catalog.providers>[0],
  params2: () => Parameters<ReturnType<typeof client.catalog.providers>['functions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogProvidersProviderFunctionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCatalogProvidersProviderFunctionsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getProvidersQueryKey() {
  return ['providers', '/providers'] as const
}

export function getProvidersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersQueryKey>
  >({
    queryKey: getProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProviders<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getProvidersProviderQueryKey(params: Parameters<typeof client.providers>[0]) {
  return ['providers', '/providers/{provider}', params] as const
}

export function getProvidersProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersProviderQueryKey>
  >({
    queryKey: getProvidersProviderQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProvidersProvider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.providers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProvidersProviderQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getProvidersProviderTemplatesQueryKey(
  params: Parameters<typeof client.providers>[0],
) {
  return ['providers', '/providers/{provider}/templates', params] as const
}

export function getProvidersProviderTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersProviderTemplatesQueryKey>
  >({
    queryKey: getProvidersProviderTemplatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProvidersProviderTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.providers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['templates']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProvidersProviderTemplatesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getIntegrationsQueryKey() {
  return ['integrations', '/integrations'] as const
}

export function getIntegrationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(options?: Parameters<typeof client.integrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsQueryKey>
  >({
    queryKey: getIntegrationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIntegrationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostIntegrationsMutationKey() {
  return ['integrations', '/integrations', 'POST'] as const
}

export function getPostIntegrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.post>[0]
      options?: Parameters<typeof client.integrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.integrations.post>[0]
          options?: Parameters<typeof client.integrations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIntegrationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostIntegrationsQuickstartMutationKey() {
  return ['integrations', '/integrations/quickstart', 'POST'] as const
}

export function getPostIntegrationsQuickstartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.quickstart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.quickstart.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.quickstart.post>[0]
      options?: Parameters<typeof client.integrations.quickstart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsQuickstartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.quickstart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostIntegrationsQuickstart<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.quickstart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.integrations.quickstart.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.integrations.quickstart.post>[0]
          options?: Parameters<typeof client.integrations.quickstart.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIntegrationsQuickstartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getIntegrationsUniqueKeyQueryKey(
  params: Parameters<typeof client.integrations>[0],
  options?: Parameters<ReturnType<typeof client.integrations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integrations', '/integrations/{uniqueKey}', params, keyArgs] as const
}

export function getIntegrationsUniqueKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: Parameters<ReturnType<typeof client.integrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsUniqueKeyQueryKey>
  >({
    queryKey: getIntegrationsUniqueKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .integrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIntegrationsUniqueKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.integrations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsUniqueKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIntegrationsUniqueKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteIntegrationsUniqueKeyMutationKey() {
  return ['integrations', '/integrations/{uniqueKey}', 'DELETE'] as const
}

export function getDeleteIntegrationsUniqueKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntegrationsUniqueKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteIntegrationsUniqueKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.integrations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIntegrationsUniqueKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchIntegrationsUniqueKeyMutationKey() {
  return ['integrations', '/integrations/{uniqueKey}', 'PATCH'] as const
}

export function getPatchIntegrationsUniqueKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.integrations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.integrations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIntegrationsUniqueKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchIntegrationsUniqueKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.integrations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.integrations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.integrations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchIntegrationsUniqueKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getIntegrationsUniqueKeyFunctionsQueryKey(
  params: Parameters<typeof client.integrations>[0],
  options?: Parameters<ReturnType<typeof client.integrations>['functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integrations', '/integrations/{uniqueKey}/functions', params, keyArgs] as const
}

export function getIntegrationsUniqueKeyFunctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: Parameters<ReturnType<typeof client.integrations>['functions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsUniqueKeyFunctionsQueryKey>
  >({
    queryKey: getIntegrationsUniqueKeyFunctionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .integrations(params)
        .functions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIntegrationsUniqueKeyFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.integrations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsUniqueKeyFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['functions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIntegrationsUniqueKeyFunctionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getIntegrationsUniqueKeyFunctionsNameQueryKey(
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

export function getIntegrationsUniqueKeyFunctionsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsUniqueKeyFunctionsNameQueryKey>
  >({
    queryKey: getIntegrationsUniqueKeyFunctionsNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .integrations(params)
        .functions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIntegrationsUniqueKeyFunctionsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.integrations>[0],
  params2: () => Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsUniqueKeyFunctionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIntegrationsUniqueKeyFunctionsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteIntegrationsUniqueKeyFunctionsNameMutationKey() {
  return ['integrations', '/integrations/{uniqueKey}/functions/{name}', 'DELETE'] as const
}

export function getDeleteIntegrationsUniqueKeyFunctionsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntegrationsUniqueKeyFunctionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .integrations(params)
        .functions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteIntegrationsUniqueKeyFunctionsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.integrations>[0],
  params2: () => Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIntegrationsUniqueKeyFunctionsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getIntegrationsUniqueKeyFunctionsNameCodeQueryKey(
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

export function getIntegrationsUniqueKeyFunctionsNameCodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsUniqueKeyFunctionsNameCodeQueryKey>
  >({
    queryKey: getIntegrationsUniqueKeyFunctionsNameCodeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .integrations(params)
        .functions(params2)
        .code.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIntegrationsUniqueKeyFunctionsNameCode<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.integrations>[0],
  params2: () => Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsUniqueKeyFunctionsNameCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIntegrationsUniqueKeyFunctionsNameCodeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getConnectionQueryKey(options?: Parameters<typeof client.connection.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connection', '/connection', keyArgs] as const
}

export function getConnectionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connection.get>>['error'], null>,
>(options?: Parameters<typeof client.connection.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionQueryKey>
  >({
    queryKey: getConnectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connection.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConnection<
  TData = Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connection.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connection.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConnectionQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostConnectionMutationKey() {
  return ['connection', '/connection', 'POST'] as const
}

export function getPostConnectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connection.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connection.post>[0]
      options?: Parameters<typeof client.connection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConnection<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connection.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connection.post>[0]
          options?: Parameters<typeof client.connection.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConnectionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConnectionConnectionIdQueryKey(
  params: Parameters<typeof client.connection>[0],
  options: Parameters<ReturnType<typeof client.connection>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connection', '/connection/{connectionId}', params, keyArgs] as const
}

export function getConnectionConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.connection>[0],
  options: Parameters<ReturnType<typeof client.connection>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionConnectionIdQueryKey>
  >({
    queryKey: getConnectionConnectionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connection(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectConnectionConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.connection>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.connection>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getConnectionConnectionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteConnectionConnectionIdMutationKey() {
  return ['connection', '/connection/{connectionId}', 'DELETE'] as const
}

export function getDeleteConnectionConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connection>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connection>['delete']>[0]
      options: Parameters<ReturnType<typeof client.connection>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connection(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConnectionConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.connection>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connection>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connection>['delete']>[0]
          options: Parameters<ReturnType<typeof client.connection>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConnectionConnectionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConnectionMetadataMutationKey() {
  return ['connection', '/connection/metadata', 'POST'] as const
}

export function getPostConnectionMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connection.metadata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connection.metadata.post>[0]
      options?: Parameters<typeof client.connection.metadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connection.metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConnectionMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.connection.metadata.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.connection.metadata.post>[0]
          options?: Parameters<typeof client.connection.metadata.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConnectionMetadataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchConnectionMetadataMutationKey() {
  return ['connection', '/connection/metadata', 'PATCH'] as const
}

export function getPatchConnectionMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.metadata.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connection.metadata.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connection.metadata.patch>[0]
      options?: Parameters<typeof client.connection.metadata.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConnectionMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connection.metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchConnectionMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.metadata.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.connection.metadata.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.connection.metadata.patch>[0]
          options?: Parameters<typeof client.connection.metadata.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchConnectionMetadataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConnectionConnectionIdMetadataMutationKey() {
  return ['connection', '/connection/{connectionId}/metadata', 'POST'] as const
}

export function getPostConnectionConnectionIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[0]
      options: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionConnectionIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connection(params).metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConnectionConnectionIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.connection>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[0]
          options: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConnectionConnectionIdMetadataMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchConnectionConnectionIdMetadataMutationKey() {
  return ['connection', '/connection/{connectionId}/metadata', 'PATCH'] as const
}

export function getPatchConnectionConnectionIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[0]
      options: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConnectionConnectionIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connection(params).metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchConnectionConnectionIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.connection>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[0]
          options: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchConnectionConnectionIdMetadataMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConnectionsQueryKey(options?: Parameters<typeof client.connections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections', keyArgs] as const
}

export function getConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(options?: Parameters<typeof client.connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsQueryKey>
  >({
    queryKey: getConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostConnectionsMutationKey() {
  return ['connections', '/connections', 'POST'] as const
}

export function getPostConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.post>[0]
      options?: Parameters<typeof client.connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connections.post>[0]
          options?: Parameters<typeof client.connections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConnectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConnectionsConnectionIdQueryKey(
  params: Parameters<typeof client.connections>[0],
  options: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections/{connectionId}', params, keyArgs] as const
}

export function getConnectionsConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsConnectionIdQueryKey>
  >({
    queryKey: getConnectionsConnectionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.connections>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getConnectionsConnectionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteConnectionsConnectionIdMutationKey() {
  return ['connections', '/connections/{connectionId}', 'DELETE'] as const
}

export function getDeleteConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
      options: Parameters<ReturnType<typeof client.connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.connections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
          options: Parameters<ReturnType<typeof client.connections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConnectionsConnectionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchConnectionsConnectionIdMutationKey() {
  return ['connections', '/connections/{connectionId}', 'PATCH'] as const
}

export function getPatchConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.connections>['patch']>[0]
      options: Parameters<ReturnType<typeof client.connections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.connections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.connections>['patch']>[0]
          options: Parameters<ReturnType<typeof client.connections>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchConnectionsConnectionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConnectionsMetadataMutationKey() {
  return ['connections', '/connections/metadata', 'POST'] as const
}

export function getPostConnectionsMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.metadata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.metadata.post>[0]
      options?: Parameters<typeof client.connections.metadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConnectionsMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.connections.metadata.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.connections.metadata.post>[0]
          options?: Parameters<typeof client.connections.metadata.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConnectionsMetadataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchConnectionsMetadataMutationKey() {
  return ['connections', '/connections/metadata', 'PATCH'] as const
}

export function getPatchConnectionsMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.metadata.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.metadata.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.metadata.patch>[0]
      options?: Parameters<typeof client.connections.metadata.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConnectionsMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchConnectionsMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.metadata.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.connections.metadata.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.connections.metadata.patch>[0]
          options?: Parameters<typeof client.connections.metadata.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchConnectionsMetadataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getScriptsConfigQueryKey(
  options?: Parameters<typeof client.scripts.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scripts', '/scripts/config', keyArgs] as const
}

export function getScriptsConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.config.get>>['error'], null>,
>(options?: Parameters<typeof client.scripts.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsConfigQueryKey>
  >({
    queryKey: getScriptsConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scripts.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectScriptsConfig<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.config.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getScriptsConfigQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostFunctionsCompileMutationKey() {
  return ['functions', '/functions/compile', 'POST'] as const
}

export function getPostFunctionsCompileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.compile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.functions.compile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.functions.compile.post>[0]
      options?: Parameters<typeof client.functions.compile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsCompileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions.compile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostFunctionsCompile<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.compile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.functions.compile.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.functions.compile.post>[0]
          options?: Parameters<typeof client.functions.compile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFunctionsCompileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostFunctionsDryrunsMutationKey() {
  return ['functions', '/functions/dryruns', 'POST'] as const
}

export function getPostFunctionsDryrunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.dryruns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.functions.dryruns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.functions.dryruns.post>[0]
      options?: Parameters<typeof client.functions.dryruns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsDryrunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions.dryruns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostFunctionsDryruns<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.dryruns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.functions.dryruns.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.functions.dryruns.post>[0]
          options?: Parameters<typeof client.functions.dryruns.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFunctionsDryrunsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getFunctionsDryrunsIdQueryKey(
  params: Parameters<typeof client.functions.dryruns>[0],
) {
  return ['functions', '/functions/dryruns/{id}', params] as const
}

export function getFunctionsDryrunsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions.dryruns>[0],
  options?: Parameters<ReturnType<typeof client.functions.dryruns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsDryrunsIdQueryKey>
  >({
    queryKey: getFunctionsDryrunsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.functions
        .dryruns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectFunctionsDryrunsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.functions.dryruns>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsDryrunsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions.dryruns>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFunctionsDryrunsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostFunctionsDeploymentsMutationKey() {
  return ['functions', '/functions/deployments', 'POST'] as const
}

export function getPostFunctionsDeploymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.functions.deployments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.functions.deployments.post>[0]
      options?: Parameters<typeof client.functions.deployments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions.deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostFunctionsDeployments<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.functions.deployments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.functions.deployments.post>[0]
          options?: Parameters<typeof client.functions.deployments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFunctionsDeploymentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getFunctionsDeploymentsIdQueryKey(
  params: Parameters<typeof client.functions.deployments>[0],
) {
  return ['functions', '/functions/deployments/{id}', params] as const
}

export function getFunctionsDeploymentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions.deployments>[0],
  options?: Parameters<ReturnType<typeof client.functions.deployments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsDeploymentsIdQueryKey>
  >({
    queryKey: getFunctionsDeploymentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.functions
        .deployments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectFunctionsDeploymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.functions.deployments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsDeploymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions.deployments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFunctionsDeploymentsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getRecordsQueryKey(options: Parameters<typeof client.records.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['records', '/records', keyArgs] as const
}

export function getRecordsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.records.get>>['error'], null>,
>(options: Parameters<typeof client.records.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecordsQueryKey>
  >({
    queryKey: getRecordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.records.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectRecords<
  TData = Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.records.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.records.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRecordsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPatchRecordsPruneMutationKey() {
  return ['records', '/records/prune', 'PATCH'] as const
}

export function getPatchRecordsPruneMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.records.prune.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.records.prune.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.records.prune.patch>[0]
      options: Parameters<typeof client.records.prune.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRecordsPruneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.records.prune.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchRecordsPrune<
  TError = Exclude<Awaited<ReturnType<typeof client.records.prune.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.records.prune.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.records.prune.patch>[0]
          options: Parameters<typeof client.records.prune.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRecordsPruneMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSyncTriggerMutationKey() {
  return ['sync', '/sync/trigger', 'POST'] as const
}

export function getPostSyncTriggerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.trigger.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.trigger.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.trigger.post>[0]
      options?: Parameters<typeof client.sync.trigger.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.trigger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSyncTrigger<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.trigger.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sync.trigger.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sync.trigger.post>[0]
          options?: Parameters<typeof client.sync.trigger.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncTriggerMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSyncStartMutationKey() {
  return ['sync', '/sync/start', 'POST'] as const
}

export function getPostSyncStartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.start.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.start.post>[0]
      options?: Parameters<typeof client.sync.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSyncStart<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sync.start.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sync.start.post>[0]
          options?: Parameters<typeof client.sync.start.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncStartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSyncPauseMutationKey() {
  return ['sync', '/sync/pause', 'POST'] as const
}

export function getPostSyncPauseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.pause.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.pause.post>[0]
      options?: Parameters<typeof client.sync.pause.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSyncPause<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sync.pause.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sync.pause.post>[0]
          options?: Parameters<typeof client.sync.pause.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncPauseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSyncStatusQueryKey(options: Parameters<typeof client.sync.status.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sync', '/sync/status', keyArgs] as const
}

export function getSyncStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.status.get>>['error'], null>,
>(options: Parameters<typeof client.sync.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSyncStatusQueryKey>
  >({
    queryKey: getSyncStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sync.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSyncStatus<
  TData = Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.status.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSyncStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sync.status.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSyncStatusQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostSyncNameVariantVariantMutationKey() {
  return ['sync', '/sync/{name}/variant/{variant}', 'POST'] as const
}

export function getPostSyncNameVariantVariantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sync>[0],
  params2: Parameters<ReturnType<typeof client.sync>['variant']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncNameVariantVariantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync(params).variant(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSyncNameVariantVariant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sync>[0],
  params2: () => Parameters<ReturnType<typeof client.sync>['variant']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncNameVariantVariantMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteSyncNameVariantVariantMutationKey() {
  return ['sync', '/sync/{name}/variant/{variant}', 'DELETE'] as const
}

export function getDeleteSyncNameVariantVariantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sync>[0],
  params2: Parameters<ReturnType<typeof client.sync>['variant']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSyncNameVariantVariantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync(params).variant(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSyncNameVariantVariant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sync>[0],
  params2: () => Parameters<ReturnType<typeof client.sync>['variant']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSyncNameVariantVariantMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionActionIdQueryKey(params: Parameters<typeof client.action>[0]) {
  return ['action', '/action/{actionId}', params] as const
}

export function getActionActionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.action>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.action>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.action>[0],
  options?: Parameters<ReturnType<typeof client.action>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.action>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionActionIdQueryKey>
  >({
    queryKey: getActionActionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .action(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectActionActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.action>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.action>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.action>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.action>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.action>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionActionIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutSyncUpdateConnectionFrequencyMutationKey() {
  return ['sync', '/sync/update-connection-frequency', 'PUT'] as const
}

export function getPutSyncUpdateConnectionFrequencyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sync)['update-connection-frequency']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sync)['update-connection-frequency']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[0]
      options?: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSyncUpdateConnectionFrequencyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync['update-connection-frequency'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSyncUpdateConnectionFrequency<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sync)['update-connection-frequency']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sync)['update-connection-frequency']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[0]
          options?: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSyncUpdateConnectionFrequencyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConnectionsConnectionIdToolsNameCallsMutationKey() {
  return ['connections', '/connections/{connectionId}/tools/{name}/calls', 'POST'] as const
}

export function getPostConnectionsConnectionIdToolsNameCallsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['tools']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsConnectionIdToolsNameCallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .connections(params)
        .tools(params2)
        .calls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConnectionsConnectionIdToolsNameCalls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.connections>[0],
  params2: () => Parameters<ReturnType<typeof client.connections>['tools']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConnectionsConnectionIdToolsNameCallsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostActionTriggerMutationKey() {
  return ['action', '/action/trigger', 'POST'] as const
}

export function getPostActionTriggerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.action.trigger.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.action.trigger.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.action.trigger.post>[0]
      options: Parameters<typeof client.action.trigger.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.action.trigger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionTrigger<
  TError = Exclude<Awaited<ReturnType<typeof client.action.trigger.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.action.trigger.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.action.trigger.post>[0]
          options: Parameters<typeof client.action.trigger.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionTriggerMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getEnvironmentsQueryKey(options?: Parameters<typeof client.environments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environments', '/environments', keyArgs] as const
}

export function getEnvironmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(options?: Parameters<typeof client.environments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsQueryKey>
  >({
    queryKey: getEnvironmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.environments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEnvironments<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.environments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnvironmentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostEnvironmentsMutationKey() {
  return ['environments', '/environments', 'POST'] as const
}

export function getPostEnvironmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.environments.post>[0]
      options?: Parameters<typeof client.environments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.environments.post>[0]
          options?: Parameters<typeof client.environments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEnvironmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getEnvironmentsEnvironmentUuidQueryKey(
  params: Parameters<typeof client.environments>[0],
  options?: Parameters<ReturnType<typeof client.environments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environments', '/environments/{environmentUuid}', params, keyArgs] as const
}

export function getEnvironmentsEnvironmentUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: Parameters<ReturnType<typeof client.environments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsEnvironmentUuidQueryKey>
  >({
    queryKey: getEnvironmentsEnvironmentUuidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .environments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnvironmentsEnvironmentUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsEnvironmentUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnvironmentsEnvironmentUuidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteEnvironmentsEnvironmentUuidMutationKey() {
  return ['environments', '/environments/{environmentUuid}', 'DELETE'] as const
}

export function getDeleteEnvironmentsEnvironmentUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvironmentsEnvironmentUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteEnvironmentsEnvironmentUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEnvironmentsEnvironmentUuidMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchEnvironmentsEnvironmentUuidMutationKey() {
  return ['environments', '/environments/{environmentUuid}', 'PATCH'] as const
}

export function getPatchEnvironmentsEnvironmentUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.environments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEnvironmentsEnvironmentUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchEnvironmentsEnvironmentUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.environments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchEnvironmentsEnvironmentUuidMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getEnvironmentsEnvironmentUuidApiKeysQueryKey(
  params: Parameters<typeof client.environments>[0],
  options?: Parameters<ReturnType<typeof client.environments>['api-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environments', '/environments/{environmentUuid}/api-keys', params, keyArgs] as const
}

export function getEnvironmentsEnvironmentUuidApiKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: Parameters<ReturnType<typeof client.environments>['api-keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsEnvironmentUuidApiKeysQueryKey>
  >({
    queryKey: getEnvironmentsEnvironmentUuidApiKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .environments(params)
        ['api-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnvironmentsEnvironmentUuidApiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsEnvironmentUuidApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['api-keys']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnvironmentsEnvironmentUuidApiKeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostEnvironmentsEnvironmentUuidApiKeysMutationKey() {
  return ['environments', '/environments/{environmentUuid}/api-keys', 'POST'] as const
}

export function getPostEnvironmentsEnvironmentUuidApiKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvironmentsEnvironmentUuidApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params)['api-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostEnvironmentsEnvironmentUuidApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEnvironmentsEnvironmentUuidApiKeysMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryKey(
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

export function getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryKey>
  >({
    queryKey: getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .environments(params)
        ['api-keys'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnvironmentsEnvironmentUuidApiKeysKeyUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.environments>[0],
  params2: () => Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationKey() {
  return ['environments', '/environments/{environmentUuid}/api-keys/{keyUuid}', 'DELETE'] as const
}

export function getDeleteEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .environments(params)
        ['api-keys'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteEnvironmentsEnvironmentUuidApiKeysKeyUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environments>[0],
  params2: () => Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationKey() {
  return ['environments', '/environments/{environmentUuid}/api-keys/{keyUuid}', 'PATCH'] as const
}

export function getPatchEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .environments(params)
        ['api-keys'](params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchEnvironmentsEnvironmentUuidApiKeysKeyUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environments>[0],
  params2: () => Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getEnvironmentVariablesQueryKey() {
  return ['environment-variables', '/environment-variables'] as const
}

export function getEnvironmentVariablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environment-variables']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['environment-variables']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentVariablesQueryKey>
  >({
    queryKey: getEnvironmentVariablesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['environment-variables'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEnvironmentVariables<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environment-variables']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['environment-variables']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnvironmentVariablesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostEnvironmentWebhookSigningKeyRotateMutationKey() {
  return ['environment', '/environment/webhook-signing-key/rotate', 'POST'] as const
}

export function getPostEnvironmentWebhookSigningKeyRotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.environment)['webhook-signing-key']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.environment)['webhook-signing-key']['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.environment)['webhook-signing-key']['rotate']['post']>[0]
      options?: Parameters<(typeof client.environment)['webhook-signing-key']['rotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvironmentWebhookSigningKeyRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environment['webhook-signing-key'].rotate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostEnvironmentWebhookSigningKeyRotate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.environment)['webhook-signing-key']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.environment)['webhook-signing-key']['rotate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.environment)['webhook-signing-key']['rotate']['post']>[0]
          options?: Parameters<
            (typeof client.environment)['webhook-signing-key']['rotate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEnvironmentWebhookSigningKeyRotateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProxyAnyPathQueryKey(
  params: Parameters<typeof client.proxy>[0],
  options: Parameters<ReturnType<typeof client.proxy>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['proxy', '/proxy/{anyPath}', params, keyArgs] as const
}

export function getProxyAnyPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.proxy>[0],
  options: Parameters<ReturnType<typeof client.proxy>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProxyAnyPathQueryKey>
  >({
    queryKey: getProxyAnyPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .proxy(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProxyAnyPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.proxy>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProxyAnyPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.proxy>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProxyAnyPathQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutProxyAnyPathMutationKey() {
  return ['proxy', '/proxy/{anyPath}', 'PUT'] as const
}

export function getPutProxyAnyPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.proxy>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.proxy>['put']>[0]
      options: Parameters<ReturnType<typeof client.proxy>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProxyAnyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proxy(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.proxy>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.proxy>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.proxy>['put']>[0]
          options: Parameters<ReturnType<typeof client.proxy>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutProxyAnyPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostProxyAnyPathMutationKey() {
  return ['proxy', '/proxy/{anyPath}', 'POST'] as const
}

export function getPostProxyAnyPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.proxy>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.proxy>['post']>[0]
      options: Parameters<ReturnType<typeof client.proxy>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProxyAnyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proxy(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.proxy>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.proxy>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.proxy>['post']>[0]
          options: Parameters<ReturnType<typeof client.proxy>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProxyAnyPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteProxyAnyPathMutationKey() {
  return ['proxy', '/proxy/{anyPath}', 'DELETE'] as const
}

export function getDeleteProxyAnyPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.proxy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.proxy>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.proxy>['delete']>[0]
      options: Parameters<ReturnType<typeof client.proxy>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProxyAnyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proxy(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.proxy>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.proxy>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.proxy>['delete']>[0]
          options: Parameters<ReturnType<typeof client.proxy>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProxyAnyPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchProxyAnyPathMutationKey() {
  return ['proxy', '/proxy/{anyPath}', 'PATCH'] as const
}

export function getPatchProxyAnyPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.proxy>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.proxy>['patch']>[0]
      options: Parameters<ReturnType<typeof client.proxy>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProxyAnyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proxy(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.proxy>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.proxy>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.proxy>['patch']>[0]
          options: Parameters<ReturnType<typeof client.proxy>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchProxyAnyPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConnectSessionsMutationKey() {
  return ['connect', '/connect/sessions', 'POST'] as const
}

export function getPostConnectSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connect.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connect.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connect.sessions.post>[0]
      options?: Parameters<typeof client.connect.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connect.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConnectSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.connect.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connect.sessions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connect.sessions.post>[0]
          options?: Parameters<typeof client.connect.sessions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConnectSessionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConnectSessionsReconnectMutationKey() {
  return ['connect', '/connect/sessions/reconnect', 'POST'] as const
}

export function getPostConnectSessionsReconnectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.connect.sessions.reconnect.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.connect.sessions.reconnect.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.connect.sessions.reconnect.post>[0]
      options?: Parameters<typeof client.connect.sessions.reconnect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectSessionsReconnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connect.sessions.reconnect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConnectSessionsReconnect<
  TError = Exclude<
    Awaited<ReturnType<typeof client.connect.sessions.reconnect.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.connect.sessions.reconnect.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.connect.sessions.reconnect.post>[0]
          options?: Parameters<typeof client.connect.sessions.reconnect.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConnectSessionsReconnectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConnectSessionQueryKey() {
  return ['connect', '/connect/session'] as const
}

export function getConnectSessionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connect.session.get>>['error'], null>,
>(options?: Parameters<typeof client.connect.session.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectSessionQueryKey>
  >({
    queryKey: getConnectSessionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connect.session.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConnectSession<
  TData = Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connect.session.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connect.session.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConnectSessionQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getDeleteConnectSessionMutationKey() {
  return ['connect', '/connect/session', 'DELETE'] as const
}

export function getDeleteConnectSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connect.session.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connect.session.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.connect.session.delete>[0]
      options?: Parameters<typeof client.connect.session.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connect.session.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConnectSession<
  TError = Exclude<Awaited<ReturnType<typeof client.connect.session.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connect.session.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.connect.session.delete>[0]
          options?: Parameters<typeof client.connect.session.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConnectSessionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
