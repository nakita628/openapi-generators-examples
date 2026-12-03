import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getApikeysKey() {
  return ['apikeys'] as const
}

export function getApikeysModeImportFormatKey() {
  return ['apikeys#mode=import&format'] as const
}

export function getClientcertificatesKey() {
  return ['clientcertificates'] as const
}

export function getDomainnamesKey() {
  return ['domainnames'] as const
}

export function getRestapisKey() {
  return ['restapis'] as const
}

export function getRestapisModeImportKey() {
  return ['restapis#mode=import'] as const
}

export function getSdktypesKey() {
  return ['sdktypes'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getUsageplansKey() {
  return ['usageplans'] as const
}

export function getVpclinksKey() {
  return ['vpclinks'] as const
}

export function getApikeysQueryKey(options?: Parameters<typeof client.apikeys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apikeys', '/apikeys', keyArgs] as const
}

export function getApikeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apikeys.get>>['error'], null>,
>(options?: Parameters<typeof client.apikeys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApikeysQueryKey>
  >({
    queryKey: getApikeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apikeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApikeys<
  TData = Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apikeys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApikeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apikeys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApikeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApikeysMutationKey() {
  return ['apikeys', '/apikeys', 'POST'] as const
}

export function getPostApikeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.apikeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.apikeys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.apikeys.post>[0]
      options?: Parameters<typeof client.apikeys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApikeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apikeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApikeys<
  TError = Exclude<Awaited<ReturnType<typeof client.apikeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.apikeys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.apikeys.post>[0]
            options?: Parameters<typeof client.apikeys.post>[1]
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
    const mutationDefaults = getPostApikeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestapisRestapiIdAuthorizersQueryKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/authorizers', params, keyArgs] as const
}

export function getRestapisRestapiIdAuthorizersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdAuthorizersQueryKey>
  >({
    queryKey: getRestapisRestapiIdAuthorizersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .authorizers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdAuthorizers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdAuthorizersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdAuthorizersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRestapisRestapiIdAuthorizersMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/authorizers', 'POST'] as const
}

export function getPostRestapisRestapiIdAuthorizersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.restapis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.restapis>['authorizers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestapisRestapiIdAuthorizersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).authorizers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestapisRestapiIdAuthorizers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.restapis>['authorizers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['post']>[1]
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
    const mutationDefaults = getPostRestapisRestapiIdAuthorizersMutationOptions<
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

export function getDomainnamesDomainNameBasepathmappingsQueryKey(
  params: Parameters<typeof client.domainnames>[0],
  options?: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domainnames', '/domainnames/{domain_name}/basepathmappings', params, keyArgs] as const
}

export function getDomainnamesDomainNameBasepathmappingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  options?: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainnamesDomainNameBasepathmappingsQueryKey>
  >({
    queryKey: getDomainnamesDomainNameBasepathmappingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domainnames(params)
        .basepathmappings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDomainnamesDomainNameBasepathmappings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.domainnames>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDomainnamesDomainNameBasepathmappingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDomainnamesDomainNameBasepathmappingsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostDomainnamesDomainNameBasepathmappingsMutationKey() {
  return ['domainnames', '/domainnames/{domain_name}/basepathmappings', 'POST'] as const
}

export function getPostDomainnamesDomainNameBasepathmappingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domainnames>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainnamesDomainNameBasepathmappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domainnames(params).basepathmappings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDomainnamesDomainNameBasepathmappings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.domainnames>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.domainnames>['basepathmappings']['post']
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
    const mutationDefaults = getPostDomainnamesDomainNameBasepathmappingsMutationOptions<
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

export function getRestapisRestapiIdDeploymentsQueryKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/deployments', params, keyArgs] as const
}

export function getRestapisRestapiIdDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdDeploymentsQueryKey>
  >({
    queryKey: getRestapisRestapiIdDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdDeploymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['deployments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdDeploymentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRestapisRestapiIdDeploymentsMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/deployments', 'POST'] as const
}

export function getPostRestapisRestapiIdDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.restapis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.restapis>['deployments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.restapis>['deployments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestapisRestapiIdDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestapisRestapiIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.restapis>['deployments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['deployments']['post']>[1]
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
    const mutationDefaults = getPostRestapisRestapiIdDeploymentsMutationOptions<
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

export function getRestapisRestapiIdDocumentationPartsQueryKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/documentation/parts', params, keyArgs] as const
}

export function getRestapisRestapiIdDocumentationPartsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdDocumentationPartsQueryKey>
  >({
    queryKey: getRestapisRestapiIdDocumentationPartsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .documentation.parts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdDocumentationParts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdDocumentationPartsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdDocumentationPartsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRestapisRestapiIdDocumentationPartsMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/documentation/parts', 'PUT'] as const
}

export function getPutRestapisRestapiIdDocumentationPartsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.restapis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['put']>[0]
      options?: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestapisRestapiIdDocumentationPartsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).documentation.parts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestapisRestapiIdDocumentationParts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.restapis>['documentation']['parts']['put']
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
    const mutationDefaults = getPutRestapisRestapiIdDocumentationPartsMutationOptions<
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

export function getPostRestapisRestapiIdDocumentationPartsMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/documentation/parts', 'POST'] as const
}

export function getPostRestapisRestapiIdDocumentationPartsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.restapis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestapisRestapiIdDocumentationPartsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).documentation.parts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestapisRestapiIdDocumentationParts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.restapis>['documentation']['parts']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.restapis>['documentation']['parts']['post']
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
    const mutationDefaults = getPostRestapisRestapiIdDocumentationPartsMutationOptions<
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

export function getRestapisRestapiIdDocumentationVersionsQueryKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/documentation/versions', params, keyArgs] as const
}

export function getRestapisRestapiIdDocumentationVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdDocumentationVersionsQueryKey>
  >({
    queryKey: getRestapisRestapiIdDocumentationVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .documentation.versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdDocumentationVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdDocumentationVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdDocumentationVersionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRestapisRestapiIdDocumentationVersionsMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/documentation/versions', 'POST'] as const
}

export function getPostRestapisRestapiIdDocumentationVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.restapis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.restapis>['documentation']['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestapisRestapiIdDocumentationVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .documentation.versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestapisRestapiIdDocumentationVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.restapis>['documentation']['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.restapis>['documentation']['versions']['post']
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
    const mutationDefaults = getPostRestapisRestapiIdDocumentationVersionsMutationOptions<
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

export function getDomainnamesQueryKey(options?: Parameters<typeof client.domainnames.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domainnames', '/domainnames', keyArgs] as const
}

export function getDomainnamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.domainnames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domainnames.get>>['error'], null>,
>(options?: Parameters<typeof client.domainnames.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domainnames.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainnamesQueryKey>
  >({
    queryKey: getDomainnamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domainnames.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDomainnames<
  TData = Extract<Awaited<ReturnType<typeof client.domainnames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domainnames.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.domainnames.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDomainnamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domainnames.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDomainnamesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDomainnamesMutationKey() {
  return ['domainnames', '/domainnames', 'POST'] as const
}

export function getPostDomainnamesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.domainnames.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.domainnames.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.domainnames.post>[0]
      options?: Parameters<typeof client.domainnames.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainnamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domainnames.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDomainnames<
  TError = Exclude<Awaited<ReturnType<typeof client.domainnames.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.domainnames.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.domainnames.post>[0]
            options?: Parameters<typeof client.domainnames.post>[1]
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
    const mutationDefaults = getPostDomainnamesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestapisRestapiIdModelsQueryKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/models', params, keyArgs] as const
}

export function getRestapisRestapiIdModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['models']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdModelsQueryKey>
  >({
    queryKey: getRestapisRestapiIdModelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['models']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdModelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRestapisRestapiIdModelsMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/models', 'POST'] as const
}

export function getPostRestapisRestapiIdModelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.restapis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.restapis>['models']['post']>[0]
      options?: Parameters<ReturnType<typeof client.restapis>['models']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestapisRestapiIdModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestapisRestapiIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.restapis>['models']['post']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['models']['post']>[1]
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
    const mutationDefaults = getPostRestapisRestapiIdModelsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestapisRestapiIdRequestvalidatorsQueryKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/requestvalidators', params, keyArgs] as const
}

export function getRestapisRestapiIdRequestvalidatorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdRequestvalidatorsQueryKey>
  >({
    queryKey: getRestapisRestapiIdRequestvalidatorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .requestvalidators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdRequestvalidators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdRequestvalidatorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdRequestvalidatorsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRestapisRestapiIdRequestvalidatorsMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/requestvalidators', 'POST'] as const
}

export function getPostRestapisRestapiIdRequestvalidatorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.restapis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['post']>[0]
      options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestapisRestapiIdRequestvalidatorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).requestvalidators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestapisRestapiIdRequestvalidators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['post']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['post']>[1]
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
    const mutationDefaults = getPostRestapisRestapiIdRequestvalidatorsMutationOptions<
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

export function getPostRestapisRestapiIdResourcesParentIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/resources/{parent_id}', 'POST'] as const
}

export function getPostRestapisRestapiIdResourcesParentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestapisRestapiIdResourcesParentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).resources(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestapisRestapiIdResourcesParentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['post']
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
    const mutationDefaults = getPostRestapisRestapiIdResourcesParentIdMutationOptions<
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

export function getRestapisQueryKey(options?: Parameters<typeof client.restapis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis', keyArgs] as const
}

export function getRestapisQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.restapis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.restapis.get>>['error'], null>,
>(options?: Parameters<typeof client.restapis.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.restapis.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisQueryKey>
  >({
    queryKey: getRestapisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.restapis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestapis<
  TData = Extract<Awaited<ReturnType<typeof client.restapis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.restapis.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.restapis.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.restapis.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRestapisQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRestapisMutationKey() {
  return ['restapis', '/restapis', 'POST'] as const
}

export function getPostRestapisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.restapis.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.restapis.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.restapis.post>[0]
      options?: Parameters<typeof client.restapis.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestapisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestapis<
  TError = Exclude<Awaited<ReturnType<typeof client.restapis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.restapis.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.restapis.post>[0]
            options?: Parameters<typeof client.restapis.post>[1]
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
    const mutationDefaults = getPostRestapisMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestapisRestapiIdStagesQueryKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['stages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/stages', params, keyArgs] as const
}

export function getRestapisRestapiIdStagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['stages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdStagesQueryKey>
  >({
    queryKey: getRestapisRestapiIdStagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .stages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdStages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdStagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['stages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdStagesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRestapisRestapiIdStagesMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/stages', 'POST'] as const
}

export function getPostRestapisRestapiIdStagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.restapis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.restapis>['stages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.restapis>['stages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestapisRestapiIdStagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).stages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestapisRestapiIdStages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.restapis>['stages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['stages']['post']>[1]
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
    const mutationDefaults = getPostRestapisRestapiIdStagesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsageplansQueryKey(options?: Parameters<typeof client.usageplans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usageplans', '/usageplans', keyArgs] as const
}

export function getUsageplansQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.usageplans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usageplans.get>>['error'], null>,
>(options?: Parameters<typeof client.usageplans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.usageplans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsageplansQueryKey>
  >({
    queryKey: getUsageplansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.usageplans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsageplans<
  TData = Extract<Awaited<ReturnType<typeof client.usageplans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usageplans.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.usageplans.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsageplansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usageplans.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsageplansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUsageplansMutationKey() {
  return ['usageplans', '/usageplans', 'POST'] as const
}

export function getPostUsageplansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.usageplans.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.usageplans.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.usageplans.post>[0]
      options?: Parameters<typeof client.usageplans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsageplansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usageplans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsageplans<
  TError = Exclude<Awaited<ReturnType<typeof client.usageplans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.usageplans.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.usageplans.post>[0]
            options?: Parameters<typeof client.usageplans.post>[1]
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
    const mutationDefaults = getPostUsageplansMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsageplansUsageplanIdKeysQueryKey(
  params: Parameters<typeof client.usageplans>[0],
  options?: Parameters<ReturnType<typeof client.usageplans>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usageplans', '/usageplans/{usageplanId}/keys', params, keyArgs] as const
}

export function getUsageplansUsageplanIdKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  options?: Parameters<ReturnType<typeof client.usageplans>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsageplansUsageplanIdKeysQueryKey>
  >({
    queryKey: getUsageplansUsageplanIdKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .usageplans(params)
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsageplansUsageplanIdKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.usageplans>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsageplansUsageplanIdKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.usageplans>['keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsageplansUsageplanIdKeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUsageplansUsageplanIdKeysMutationKey() {
  return ['usageplans', '/usageplans/{usageplanId}/keys', 'POST'] as const
}

export function getPostUsageplansUsageplanIdKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.usageplans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.usageplans>['keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.usageplans>['keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsageplansUsageplanIdKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usageplans(params).keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsageplansUsageplanIdKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.usageplans>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.usageplans>['keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.usageplans>['keys']['post']>[1]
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
    const mutationDefaults = getPostUsageplansUsageplanIdKeysMutationOptions<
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

export function getVpclinksQueryKey(options?: Parameters<typeof client.vpclinks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vpclinks', '/vpclinks', keyArgs] as const
}

export function getVpclinksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vpclinks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vpclinks.get>>['error'], null>,
>(options?: Parameters<typeof client.vpclinks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vpclinks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVpclinksQueryKey>
  >({
    queryKey: getVpclinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vpclinks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVpclinks<
  TData = Extract<Awaited<ReturnType<typeof client.vpclinks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vpclinks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.vpclinks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVpclinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vpclinks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVpclinksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostVpclinksMutationKey() {
  return ['vpclinks', '/vpclinks', 'POST'] as const
}

export function getPostVpclinksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vpclinks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vpclinks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vpclinks.post>[0]
      options?: Parameters<typeof client.vpclinks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVpclinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vpclinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVpclinks<
  TError = Exclude<Awaited<ReturnType<typeof client.vpclinks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.vpclinks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.vpclinks.post>[0]
            options?: Parameters<typeof client.vpclinks.post>[1]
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
    const mutationDefaults = getPostVpclinksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApikeysApiKeyQueryKey(
  params: Parameters<typeof client.apikeys>[0],
  options?: Parameters<ReturnType<typeof client.apikeys>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apikeys', '/apikeys/{api_Key}', params, keyArgs] as const
}

export function getApikeysApiKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apikeys>[0],
  options?: Parameters<ReturnType<typeof client.apikeys>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApikeysApiKeyQueryKey>
  >({
    queryKey: getApikeysApiKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apikeys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApikeysApiKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.apikeys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApikeysApiKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apikeys>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApikeysApiKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApikeysApiKeyMutationKey() {
  return ['apikeys', '/apikeys/{api_Key}', 'DELETE'] as const
}

export function getDeleteApikeysApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apikeys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apikeys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apikeys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.apikeys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApikeysApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apikeys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApikeysApiKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apikeys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apikeys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apikeys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.apikeys>['delete']>[1]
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
    const mutationDefaults = getDeleteApikeysApiKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApikeysApiKeyMutationKey() {
  return ['apikeys', '/apikeys/{api_Key}', 'PATCH'] as const
}

export function getPatchApikeysApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apikeys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apikeys>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apikeys>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.apikeys>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApikeysApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apikeys(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApikeysApiKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apikeys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apikeys>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.apikeys>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.apikeys>['patch']>[1]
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
    const mutationDefaults = getPatchApikeysApiKeyMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestapisRestapiIdAuthorizersAuthorizerIdQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/authorizers/{authorizer_id}',
    params,
    params2,
  ] as const
}

export function getRestapisRestapiIdAuthorizersAuthorizerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdAuthorizersAuthorizerIdQueryKey>
  >({
    queryKey: getRestapisRestapiIdAuthorizersAuthorizerIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .authorizers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdAuthorizersAuthorizerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdAuthorizersAuthorizerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdAuthorizersAuthorizerIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRestapisRestapiIdAuthorizersAuthorizerIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/authorizers/{authorizer_id}', 'POST'] as const
}

export function getPostRestapisRestapiIdAuthorizersAuthorizerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestapisRestapiIdAuthorizersAuthorizerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).authorizers(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestapisRestapiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']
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
    const mutationDefaults = getPostRestapisRestapiIdAuthorizersAuthorizerIdMutationOptions<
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

export function getDeleteRestapisRestapiIdAuthorizersAuthorizerIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/authorizers/{authorizer_id}', 'DELETE'] as const
}

export function getDeleteRestapisRestapiIdAuthorizersAuthorizerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestapisRestapiIdAuthorizersAuthorizerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .authorizers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']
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
    const mutationDefaults = getDeleteRestapisRestapiIdAuthorizersAuthorizerIdMutationOptions<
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

export function getPatchRestapisRestapiIdAuthorizersAuthorizerIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/authorizers/{authorizer_id}', 'PATCH'] as const
}

export function getPatchRestapisRestapiIdAuthorizersAuthorizerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRestapisRestapiIdAuthorizersAuthorizerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .authorizers(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']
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
    const mutationDefaults = getPatchRestapisRestapiIdAuthorizersAuthorizerIdMutationOptions<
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

export function getDomainnamesDomainNameBasepathmappingsBasePathQueryKey(
  params: Parameters<typeof client.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0],
) {
  return [
    'domainnames',
    '/domainnames/{domain_name}/basepathmappings/{base_path}',
    params,
    params2,
  ] as const
}

export function getDomainnamesDomainNameBasepathmappingsBasePathQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainnamesDomainNameBasepathmappingsBasePathQueryKey>
  >({
    queryKey: getDomainnamesDomainNameBasepathmappingsBasePathQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domainnames(params)
        .basepathmappings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDomainnamesDomainNameBasepathmappingsBasePath<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.domainnames>[0],
  params2: () => Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDomainnamesDomainNameBasepathmappingsBasePathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDomainnamesDomainNameBasepathmappingsBasePathQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteDomainnamesDomainNameBasepathmappingsBasePathMutationKey() {
  return [
    'domainnames',
    '/domainnames/{domain_name}/basepathmappings/{base_path}',
    'DELETE',
  ] as const
}

export function getDeleteDomainnamesDomainNameBasepathmappingsBasePathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomainnamesDomainNameBasepathmappingsBasePathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domainnames(params)
        .basepathmappings(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDomainnamesDomainNameBasepathmappingsBasePath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.domainnames>[0],
  params2: () => Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']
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
    const mutationDefaults = getDeleteDomainnamesDomainNameBasepathmappingsBasePathMutationOptions<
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

export function getPatchDomainnamesDomainNameBasepathmappingsBasePathMutationKey() {
  return [
    'domainnames',
    '/domainnames/{domain_name}/basepathmappings/{base_path}',
    'PATCH',
  ] as const
}

export function getPatchDomainnamesDomainNameBasepathmappingsBasePathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDomainnamesDomainNameBasepathmappingsBasePathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domainnames(params)
        .basepathmappings(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchDomainnamesDomainNameBasepathmappingsBasePath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.domainnames>[0],
  params2: () => Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']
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
    const mutationDefaults = getPatchDomainnamesDomainNameBasepathmappingsBasePathMutationOptions<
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

export function getClientcertificatesClientcertificateIdQueryKey(
  params: Parameters<typeof client.clientcertificates>[0],
) {
  return ['clientcertificates', '/clientcertificates/{clientcertificate_id}', params] as const
}

export function getClientcertificatesClientcertificateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clientcertificates>[0],
  options?: Parameters<ReturnType<typeof client.clientcertificates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClientcertificatesClientcertificateIdQueryKey>
  >({
    queryKey: getClientcertificatesClientcertificateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clientcertificates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createClientcertificatesClientcertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.clientcertificates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClientcertificatesClientcertificateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clientcertificates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClientcertificatesClientcertificateIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteClientcertificatesClientcertificateIdMutationKey() {
  return ['clientcertificates', '/clientcertificates/{clientcertificate_id}', 'DELETE'] as const
}

export function getDeleteClientcertificatesClientcertificateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clientcertificates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clientcertificates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.clientcertificates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClientcertificatesClientcertificateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clientcertificates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteClientcertificatesClientcertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.clientcertificates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.clientcertificates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.clientcertificates>['delete']>[1]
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
    const mutationDefaults = getDeleteClientcertificatesClientcertificateIdMutationOptions<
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

export function getPatchClientcertificatesClientcertificateIdMutationKey() {
  return ['clientcertificates', '/clientcertificates/{clientcertificate_id}', 'PATCH'] as const
}

export function getPatchClientcertificatesClientcertificateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clientcertificates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clientcertificates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.clientcertificates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchClientcertificatesClientcertificateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clientcertificates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchClientcertificatesClientcertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.clientcertificates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.clientcertificates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.clientcertificates>['patch']>[1]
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
    const mutationDefaults = getPatchClientcertificatesClientcertificateIdMutationOptions<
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

export function getRestapisRestapiIdDeploymentsDeploymentIdQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['deployments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restapis',
    '/restapis/{restapi_id}/deployments/{deployment_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRestapisRestapiIdDeploymentsDeploymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['deployments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdDeploymentsDeploymentIdQueryKey>
  >({
    queryKey: getRestapisRestapiIdDeploymentsDeploymentIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .deployments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdDeploymentsDeploymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['deployments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdDeploymentsDeploymentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdDeploymentsDeploymentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRestapisRestapiIdDeploymentsDeploymentIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/deployments/{deployment_id}', 'DELETE'] as const
}

export function getDeleteRestapisRestapiIdDeploymentsDeploymentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestapisRestapiIdDeploymentsDeploymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .deployments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['deployments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']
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
    const mutationDefaults = getDeleteRestapisRestapiIdDeploymentsDeploymentIdMutationOptions<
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

export function getPatchRestapisRestapiIdDeploymentsDeploymentIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/deployments/{deployment_id}', 'PATCH'] as const
}

export function getPatchRestapisRestapiIdDeploymentsDeploymentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRestapisRestapiIdDeploymentsDeploymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .deployments(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['deployments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']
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
    const mutationDefaults = getPatchRestapisRestapiIdDeploymentsDeploymentIdMutationOptions<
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

export function getRestapisRestapiIdDocumentationPartsPartIdQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0],
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/documentation/parts/{part_id}',
    params,
    params2,
  ] as const
}

export function getRestapisRestapiIdDocumentationPartsPartIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdDocumentationPartsPartIdQueryKey>
  >({
    queryKey: getRestapisRestapiIdDocumentationPartsPartIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .documentation.parts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdDocumentationPartsPartId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdDocumentationPartsPartIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdDocumentationPartsPartIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRestapisRestapiIdDocumentationPartsPartIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/documentation/parts/{part_id}', 'DELETE'] as const
}

export function getDeleteRestapisRestapiIdDocumentationPartsPartIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestapisRestapiIdDocumentationPartsPartIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .documentation.parts(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdDocumentationPartsPartId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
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
    const mutationDefaults = getDeleteRestapisRestapiIdDocumentationPartsPartIdMutationOptions<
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

export function getPatchRestapisRestapiIdDocumentationPartsPartIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/documentation/parts/{part_id}', 'PATCH'] as const
}

export function getPatchRestapisRestapiIdDocumentationPartsPartIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRestapisRestapiIdDocumentationPartsPartIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .documentation.parts(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiIdDocumentationPartsPartId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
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
    const mutationDefaults = getPatchRestapisRestapiIdDocumentationPartsPartIdMutationOptions<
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

export function getRestapisRestapiIdDocumentationVersionsDocVersionQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0],
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/documentation/versions/{doc_version}',
    params,
    params2,
  ] as const
}

export function getRestapisRestapiIdDocumentationVersionsDocVersionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdDocumentationVersionsDocVersionQueryKey>
  >({
    queryKey: getRestapisRestapiIdDocumentationVersionsDocVersionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .documentation.versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdDocumentationVersionsDocVersion<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdDocumentationVersionsDocVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdDocumentationVersionsDocVersionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRestapisRestapiIdDocumentationVersionsDocVersionMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/documentation/versions/{doc_version}',
    'DELETE',
  ] as const
}

export function getDeleteRestapisRestapiIdDocumentationVersionsDocVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestapisRestapiIdDocumentationVersionsDocVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .documentation.versions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdDocumentationVersionsDocVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.restapis>['documentation']['versions']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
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
    const mutationDefaults =
      getDeleteRestapisRestapiIdDocumentationVersionsDocVersionMutationOptions<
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

export function getPatchRestapisRestapiIdDocumentationVersionsDocVersionMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/documentation/versions/{doc_version}',
    'PATCH',
  ] as const
}

export function getPatchRestapisRestapiIdDocumentationVersionsDocVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRestapisRestapiIdDocumentationVersionsDocVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .documentation.versions(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiIdDocumentationVersionsDocVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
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
    const mutationDefaults =
      getPatchRestapisRestapiIdDocumentationVersionsDocVersionMutationOptions<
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

export function getDomainnamesDomainNameQueryKey(params: Parameters<typeof client.domainnames>[0]) {
  return ['domainnames', '/domainnames/{domain_name}', params] as const
}

export function getDomainnamesDomainNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  options?: Parameters<ReturnType<typeof client.domainnames>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainnamesDomainNameQueryKey>
  >({
    queryKey: getDomainnamesDomainNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domainnames(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDomainnamesDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.domainnames>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDomainnamesDomainNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domainnames>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDomainnamesDomainNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteDomainnamesDomainNameMutationKey() {
  return ['domainnames', '/domainnames/{domain_name}', 'DELETE'] as const
}

export function getDeleteDomainnamesDomainNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domainnames>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domainnames>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.domainnames>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.domainnames>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomainnamesDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domainnames(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.domainnames>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domainnames>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.domainnames>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.domainnames>['delete']>[1]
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
    const mutationDefaults = getDeleteDomainnamesDomainNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchDomainnamesDomainNameMutationKey() {
  return ['domainnames', '/domainnames/{domain_name}', 'PATCH'] as const
}

export function getPatchDomainnamesDomainNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domainnames>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domainnames>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domainnames>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.domainnames>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDomainnamesDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domainnames(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchDomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.domainnames>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domainnames>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domainnames>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.domainnames>['patch']>[1]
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
    const mutationDefaults = getPatchDomainnamesDomainNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestapisRestapiIdGatewayresponsesResponseTypeQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/gatewayresponses/{response_type}',
    params,
    params2,
  ] as const
}

export function getRestapisRestapiIdGatewayresponsesResponseTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdGatewayresponsesResponseTypeQueryKey>
  >({
    queryKey: getRestapisRestapiIdGatewayresponsesResponseTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .gatewayresponses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdGatewayresponsesResponseType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdGatewayresponsesResponseTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdGatewayresponsesResponseTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRestapisRestapiIdGatewayresponsesResponseTypeMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/gatewayresponses/{response_type}', 'PUT'] as const
}

export function getPutRestapisRestapiIdGatewayresponsesResponseTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestapisRestapiIdGatewayresponsesResponseTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .gatewayresponses(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestapisRestapiIdGatewayresponsesResponseType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']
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
    const mutationDefaults = getPutRestapisRestapiIdGatewayresponsesResponseTypeMutationOptions<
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

export function getDeleteRestapisRestapiIdGatewayresponsesResponseTypeMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/gatewayresponses/{response_type}', 'DELETE'] as const
}

export function getDeleteRestapisRestapiIdGatewayresponsesResponseTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestapisRestapiIdGatewayresponsesResponseTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .gatewayresponses(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdGatewayresponsesResponseType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']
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
    const mutationDefaults = getDeleteRestapisRestapiIdGatewayresponsesResponseTypeMutationOptions<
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

export function getPatchRestapisRestapiIdGatewayresponsesResponseTypeMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/gatewayresponses/{response_type}', 'PATCH'] as const
}

export function getPatchRestapisRestapiIdGatewayresponsesResponseTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRestapisRestapiIdGatewayresponsesResponseTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .gatewayresponses(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiIdGatewayresponsesResponseType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']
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
    const mutationDefaults = getPatchRestapisRestapiIdGatewayresponsesResponseTypeMutationOptions<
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

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration',
    params,
    params2,
    params3,
  ] as const
}

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationQueryKey>
  >({
    queryKey: getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .integration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['integration']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration',
    'PUT',
  ] as const
}

export function getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .integration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['integration']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['put']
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
    const mutationDefaults =
      getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration',
    'DELETE',
  ] as const
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .integration.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['integration']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['delete']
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
    const mutationDefaults =
      getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration',
    'PATCH',
  ] as const
}

export function getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .integration.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['integration']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['patch']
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
    const mutationDefaults =
      getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['responses']
  >[0],
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['responses']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['responses']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
            >['integration']['responses']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeQueryKey
    >
  >({
    queryKey:
      getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .integration.responses(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['responses']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                  >['integration']['responses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['responses']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}',
    'PUT',
  ] as const
}

export function getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['responses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
            >['integration']['responses']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .integration.responses(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['responses']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                  >['integration']['responses']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['integration']['responses']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['integration']['responses']
              >['put']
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
    const mutationDefaults =
      getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}',
    'DELETE',
  ] as const
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['responses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
            >['integration']['responses']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .integration.responses(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['responses']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                  >['integration']['responses']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['integration']['responses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['integration']['responses']
              >['delete']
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
    const mutationDefaults =
      getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}',
    'PATCH',
  ] as const
}

export function getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['responses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
            >['integration']['responses']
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
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .integration.responses(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['integration']['responses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['responses']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                  >['integration']['responses']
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
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['integration']['responses']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['integration']['responses']
              >['patch']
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
    const mutationDefaults =
      getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
    params,
    params2,
    params3,
  ] as const
}

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodQueryKey>
  >({
    queryKey: getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdResourcesResourceIdMethodsHttpMethod<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
    'PUT',
  ] as const
}

export function getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethod<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['put']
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
    const mutationDefaults =
      getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
    'POST',
  ] as const
}

export function getPostRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestapisRestapiIdResourcesResourceIdMethodsHttpMethod<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['post']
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
    const mutationDefaults =
      getPostRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
    'DELETE',
  ] as const
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethod<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['delete']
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
    const mutationDefaults =
      getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
    'PATCH',
  ] as const
}

export function getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethod<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['patch']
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
    const mutationDefaults =
      getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['responses']
  >[0],
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['responses']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['responses']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
            >['responses']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeQueryKey
    >
  >({
    queryKey: getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .responses(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['responses']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                  >['responses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['responses']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}',
    'PUT',
  ] as const
}

export function getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['responses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
            >['responses']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .responses(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['responses']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                  >['responses']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['responses']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['responses']
              >['put']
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
    const mutationDefaults =
      getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}',
    'DELETE',
  ] as const
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['responses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
            >['responses']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .responses(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['responses']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                  >['responses']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['responses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['responses']
              >['delete']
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
    const mutationDefaults =
      getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}',
    'PATCH',
  ] as const
}

export function getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['responses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
            >['responses']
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
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .methods(params3)
        .responses(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
          >['responses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['responses']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                  >['responses']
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
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['responses']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                >['responses']
              >['patch']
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
    const mutationDefaults =
      getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestapisRestapiIdModelsModelNameQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['models']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restapis',
    '/restapis/{restapi_id}/models/{model_name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRestapisRestapiIdModelsModelNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['models']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdModelsModelNameQueryKey>
  >({
    queryKey: getRestapisRestapiIdModelsModelNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .models(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdModelsModelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['models']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdModelsModelNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdModelsModelNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRestapisRestapiIdModelsModelNameMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/models/{model_name}', 'DELETE'] as const
}

export function getDeleteRestapisRestapiIdModelsModelNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['models']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestapisRestapiIdModelsModelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).models(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdModelsModelName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['models']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['models']>['delete']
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
    const mutationDefaults = getDeleteRestapisRestapiIdModelsModelNameMutationOptions<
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

export function getPatchRestapisRestapiIdModelsModelNameMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/models/{model_name}', 'PATCH'] as const
}

export function getPatchRestapisRestapiIdModelsModelNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['models']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRestapisRestapiIdModelsModelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).models(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiIdModelsModelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['models']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['models']>['patch']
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
    const mutationDefaults = getPatchRestapisRestapiIdModelsModelNameMutationOptions<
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

export function getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0],
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/requestvalidators/{requestvalidator_id}',
    params,
    params2,
  ] as const
}

export function getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdQueryKey>
  >({
    queryKey: getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .requestvalidators(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdRequestvalidatorsRequestvalidatorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRestapisRestapiIdRequestvalidatorsRequestvalidatorIdMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/requestvalidators/{requestvalidator_id}',
    'DELETE',
  ] as const
}

export function getDeleteRestapisRestapiIdRequestvalidatorsRequestvalidatorIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestapisRestapiIdRequestvalidatorsRequestvalidatorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .requestvalidators(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdRequestvalidatorsRequestvalidatorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']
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
    const mutationDefaults =
      getDeleteRestapisRestapiIdRequestvalidatorsRequestvalidatorIdMutationOptions<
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

export function getPatchRestapisRestapiIdRequestvalidatorsRequestvalidatorIdMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/requestvalidators/{requestvalidator_id}',
    'PATCH',
  ] as const
}

export function getPatchRestapisRestapiIdRequestvalidatorsRequestvalidatorIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRestapisRestapiIdRequestvalidatorsRequestvalidatorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .requestvalidators(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiIdRequestvalidatorsRequestvalidatorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']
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
    const mutationDefaults =
      getPatchRestapisRestapiIdRequestvalidatorsRequestvalidatorIdMutationOptions<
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

export function getRestapisRestapiIdResourcesResourceIdQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRestapisRestapiIdResourcesResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdResourcesResourceIdQueryKey>
  >({
    queryKey: getRestapisRestapiIdResourcesResourceIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .resources(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdResourcesResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdResourcesResourceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdResourcesResourceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/resources/{resource_id}', 'DELETE'] as const
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestapisRestapiIdResourcesResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).resources(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdResourcesResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']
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
    const mutationDefaults = getDeleteRestapisRestapiIdResourcesResourceIdMutationOptions<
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

export function getPatchRestapisRestapiIdResourcesResourceIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/resources/{resource_id}', 'PATCH'] as const
}

export function getPatchRestapisRestapiIdResourcesResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRestapisRestapiIdResourcesResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).resources(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiIdResourcesResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']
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
    const mutationDefaults = getPatchRestapisRestapiIdResourcesResourceIdMutationOptions<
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

export function getRestapisRestapiIdQueryKey(params: Parameters<typeof client.restapis>[0]) {
  return ['restapis', '/restapis/{restapi_id}', params] as const
}

export function getRestapisRestapiIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdQueryKey>
  >({
    queryKey: getRestapisRestapiIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRestapisRestapiIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutRestapisRestapiIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}', 'PUT'] as const
}

export function getPutRestapisRestapiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.restapis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.restapis>['put']>[0]
      options?: Parameters<ReturnType<typeof client.restapis>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestapisRestapiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRestapisRestapiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.restapis>['put']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['put']>[1]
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
    const mutationDefaults = getPutRestapisRestapiIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRestapisRestapiIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}', 'DELETE'] as const
}

export function getDeleteRestapisRestapiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.restapis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.restapis>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.restapis>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestapisRestapiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.restapis>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['delete']>[1]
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
    const mutationDefaults = getDeleteRestapisRestapiIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchRestapisRestapiIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}', 'PATCH'] as const
}

export function getPatchRestapisRestapiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.restapis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.restapis>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.restapis>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRestapisRestapiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.restapis>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['patch']>[1]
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
    const mutationDefaults = getPatchRestapisRestapiIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestapisRestapiIdStagesStageNameQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
) {
  return ['restapis', '/restapis/{restapi_id}/stages/{stage_name}', params, params2] as const
}

export function getRestapisRestapiIdStagesStageNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdStagesStageNameQueryKey>
  >({
    queryKey: getRestapisRestapiIdStagesStageNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .stages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdStagesStageName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdStagesStageNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdStagesStageNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRestapisRestapiIdStagesStageNameMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/stages/{stage_name}', 'DELETE'] as const
}

export function getDeleteRestapisRestapiIdStagesStageNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestapisRestapiIdStagesStageNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).stages(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdStagesStageName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']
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
    const mutationDefaults = getDeleteRestapisRestapiIdStagesStageNameMutationOptions<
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

export function getPatchRestapisRestapiIdStagesStageNameMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/stages/{stage_name}', 'PATCH'] as const
}

export function getPatchRestapisRestapiIdStagesStageNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRestapisRestapiIdStagesStageNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restapis(params).stages(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRestapisRestapiIdStagesStageName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']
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
    const mutationDefaults = getPatchRestapisRestapiIdStagesStageNameMutationOptions<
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

export function getUsageplansUsageplanIdQueryKey(params: Parameters<typeof client.usageplans>[0]) {
  return ['usageplans', '/usageplans/{usageplanId}', params] as const
}

export function getUsageplansUsageplanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.usageplans>[0],
  options?: Parameters<ReturnType<typeof client.usageplans>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsageplansUsageplanIdQueryKey>
  >({
    queryKey: getUsageplansUsageplanIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .usageplans(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsageplansUsageplanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.usageplans>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsageplansUsageplanIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.usageplans>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsageplansUsageplanIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteUsageplansUsageplanIdMutationKey() {
  return ['usageplans', '/usageplans/{usageplanId}', 'DELETE'] as const
}

export function getDeleteUsageplansUsageplanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.usageplans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.usageplans>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.usageplans>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.usageplans>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsageplansUsageplanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usageplans(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsageplansUsageplanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.usageplans>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.usageplans>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.usageplans>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.usageplans>['delete']>[1]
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
    const mutationDefaults = getDeleteUsageplansUsageplanIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchUsageplansUsageplanIdMutationKey() {
  return ['usageplans', '/usageplans/{usageplanId}', 'PATCH'] as const
}

export function getPatchUsageplansUsageplanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.usageplans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.usageplans>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.usageplans>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.usageplans>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsageplansUsageplanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usageplans(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUsageplansUsageplanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.usageplans>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.usageplans>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.usageplans>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.usageplans>['patch']>[1]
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
    const mutationDefaults = getPatchUsageplansUsageplanIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsageplansUsageplanIdKeysKeyIdQueryKey(
  params: Parameters<typeof client.usageplans>[0],
  params2: Parameters<ReturnType<typeof client.usageplans>['keys']>[0],
) {
  return ['usageplans', '/usageplans/{usageplanId}/keys/{keyId}', params, params2] as const
}

export function getUsageplansUsageplanIdKeysKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  params2: Parameters<ReturnType<typeof client.usageplans>['keys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsageplansUsageplanIdKeysKeyIdQueryKey>
  >({
    queryKey: getUsageplansUsageplanIdKeysKeyIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .usageplans(params)
        .keys(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsageplansUsageplanIdKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.usageplans>[0],
  params2: () => Parameters<ReturnType<typeof client.usageplans>['keys']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsageplansUsageplanIdKeysKeyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsageplansUsageplanIdKeysKeyIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteUsageplansUsageplanIdKeysKeyIdMutationKey() {
  return ['usageplans', '/usageplans/{usageplanId}/keys/{keyId}', 'DELETE'] as const
}

export function getDeleteUsageplansUsageplanIdKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.usageplans>[0],
  params2: Parameters<ReturnType<typeof client.usageplans>['keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsageplansUsageplanIdKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usageplans(params).keys(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsageplansUsageplanIdKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.usageplans>[0],
  params2: () => Parameters<ReturnType<typeof client.usageplans>['keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']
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
    const mutationDefaults = getDeleteUsageplansUsageplanIdKeysKeyIdMutationOptions<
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

export function getVpclinksVpclinkIdQueryKey(params: Parameters<typeof client.vpclinks>[0]) {
  return ['vpclinks', '/vpclinks/{vpclink_id}', params] as const
}

export function getVpclinksVpclinkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vpclinks>[0],
  options?: Parameters<ReturnType<typeof client.vpclinks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVpclinksVpclinkIdQueryKey>
  >({
    queryKey: getVpclinksVpclinkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vpclinks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVpclinksVpclinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.vpclinks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVpclinksVpclinkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vpclinks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVpclinksVpclinkIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteVpclinksVpclinkIdMutationKey() {
  return ['vpclinks', '/vpclinks/{vpclink_id}', 'DELETE'] as const
}

export function getDeleteVpclinksVpclinkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpclinks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vpclinks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vpclinks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.vpclinks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.vpclinks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVpclinksVpclinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vpclinks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVpclinksVpclinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpclinks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vpclinks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vpclinks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.vpclinks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.vpclinks>['delete']>[1]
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
    const mutationDefaults = getDeleteVpclinksVpclinkIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchVpclinksVpclinkIdMutationKey() {
  return ['vpclinks', '/vpclinks/{vpclink_id}', 'PATCH'] as const
}

export function getPatchVpclinksVpclinkIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpclinks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vpclinks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vpclinks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vpclinks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.vpclinks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVpclinksVpclinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vpclinks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchVpclinksVpclinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpclinks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.vpclinks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vpclinks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.vpclinks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.vpclinks>['patch']>[1]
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
    const mutationDefaults = getPatchVpclinksVpclinkIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRestapisRestapiIdStagesStageNameCacheAuthorizersMutationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/stages/{stage_name}/cache/authorizers',
    'DELETE',
  ] as const
}

export function getDeleteRestapisRestapiIdStagesStageNameCacheAuthorizersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['authorizers']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['authorizers']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['authorizers']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['authorizers']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestapisRestapiIdStagesStageNameCacheAuthorizersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .stages(params2)
        .cache.authorizers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdStagesStageNameCacheAuthorizers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['authorizers']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.restapis>['stages']
                >['cache']['authorizers']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.restapis>['stages']
              >['cache']['authorizers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.restapis>['stages']
              >['cache']['authorizers']['delete']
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
    const mutationDefaults =
      getDeleteRestapisRestapiIdStagesStageNameCacheAuthorizersMutationOptions<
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

export function getDeleteRestapisRestapiIdStagesStageNameCacheDataMutationKey() {
  return ['restapis', '/restapis/{restapi_id}/stages/{stage_name}/cache/data', 'DELETE'] as const
}

export function getDeleteRestapisRestapiIdStagesStageNameCacheDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestapisRestapiIdStagesStageNameCacheDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .restapis(params)
        .stages(params2)
        .cache.data.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRestapisRestapiIdStagesStageNameCacheData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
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
    const mutationDefaults = getDeleteRestapisRestapiIdStagesStageNameCacheDataMutationOptions<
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

export function getClientcertificatesQueryKey(
  options?: Parameters<typeof client.clientcertificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clientcertificates', '/clientcertificates', keyArgs] as const
}

export function getClientcertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.clientcertificates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clientcertificates.get>>['error'], null>,
>(options?: Parameters<typeof client.clientcertificates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clientcertificates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientcertificatesQueryKey>
  >({
    queryKey: getClientcertificatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clientcertificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createClientcertificates<
  TData = Extract<
    Awaited<ReturnType<typeof client.clientcertificates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clientcertificates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.clientcertificates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClientcertificatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clientcertificates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClientcertificatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostClientcertificatesMutationKey() {
  return ['clientcertificates', '/clientcertificates', 'POST'] as const
}

export function getPostClientcertificatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.clientcertificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.clientcertificates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.clientcertificates.post>[0]
      options?: Parameters<typeof client.clientcertificates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientcertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clientcertificates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClientcertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.clientcertificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.clientcertificates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.clientcertificates.post>[0]
            options?: Parameters<typeof client.clientcertificates.post>[1]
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
    const mutationDefaults = getPostClientcertificatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountQueryKey() {
  return ['account', '/account'] as const
}

export function getAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchAccountMutationKey() {
  return ['account', '/account', 'PATCH'] as const
}

export function getPatchAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.patch>[0]
      options?: Parameters<typeof client.account.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.patch>[0]
            options?: Parameters<typeof client.account.patch>[1]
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
    const mutationDefaults = getPatchAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRestapisRestapiIdStagesStageNameExportsExportTypeQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restapis',
    '/restapis/{restapi_id}/stages/{stage_name}/exports/{export_type}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRestapisRestapiIdStagesStageNameExportsExportTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdStagesStageNameExportsExportTypeQueryKey>
  >({
    queryKey: getRestapisRestapiIdStagesStageNameExportsExportTypeQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .stages(params2)
        .exports(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdStagesStageNameExportsExportType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdStagesStageNameExportsExportTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdStagesStageNameExportsExportTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRestapisRestapiIdGatewayresponsesQueryKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/gatewayresponses', params, keyArgs] as const
}

export function getRestapisRestapiIdGatewayresponsesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdGatewayresponsesQueryKey>
  >({
    queryKey: getRestapisRestapiIdGatewayresponsesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .gatewayresponses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdGatewayresponses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdGatewayresponsesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdGatewayresponsesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRestapisRestapiIdModelsModelNameDefaultTemplateQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['models']>[0],
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/models/{model_name}/default_template',
    params,
    params2,
  ] as const
}

export function getRestapisRestapiIdModelsModelNameDefaultTemplateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['models']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdModelsModelNameDefaultTemplateQueryKey>
  >({
    queryKey: getRestapisRestapiIdModelsModelNameDefaultTemplateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .models(params2)
        .default_template.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdModelsModelNameDefaultTemplate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['models']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdModelsModelNameDefaultTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdModelsModelNameDefaultTemplateQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRestapisRestapiIdResourcesQueryKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/resources', params, keyArgs] as const
}

export function getRestapisRestapiIdResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['resources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdResourcesQueryKey>
  >({
    queryKey: getRestapisRestapiIdResourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .resources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdResourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['resources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdResourcesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRestapisRestapiIdStagesStageNameSdksSdkTypeQueryKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restapis',
    '/restapis/{restapi_id}/stages/{stage_name}/sdks/{sdk_type}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRestapisRestapiIdStagesStageNameSdksSdkTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestapisRestapiIdStagesStageNameSdksSdkTypeQueryKey>
  >({
    queryKey: getRestapisRestapiIdStagesStageNameSdksSdkTypeQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .restapis(params)
        .stages(params2)
        .sdks(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRestapisRestapiIdStagesStageNameSdksSdkType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.restapis>[0],
  params2: () => Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestapisRestapiIdStagesStageNameSdksSdkTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestapisRestapiIdStagesStageNameSdksSdkTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSdktypesSdktypeIdQueryKey(params: Parameters<typeof client.sdktypes>[0]) {
  return ['sdktypes', '/sdktypes/{sdktype_id}', params] as const
}

export function getSdktypesSdktypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sdktypes>[0],
  options?: Parameters<ReturnType<typeof client.sdktypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSdktypesSdktypeIdQueryKey>
  >({
    queryKey: getSdktypesSdktypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sdktypes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSdktypesSdktypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sdktypes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSdktypesSdktypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sdktypes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSdktypesSdktypeIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSdktypesQueryKey(options?: Parameters<typeof client.sdktypes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sdktypes', '/sdktypes', keyArgs] as const
}

export function getSdktypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sdktypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sdktypes.get>>['error'], null>,
>(options?: Parameters<typeof client.sdktypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sdktypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSdktypesQueryKey>
  >({
    queryKey: getSdktypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sdktypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSdktypes<
  TData = Extract<Awaited<ReturnType<typeof client.sdktypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sdktypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sdktypes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSdktypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sdktypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSdktypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTagsResourceArnQueryKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{resource_arn}', params, keyArgs] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resource_arn}', 'PUT'] as const
}

export function getPutTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['put']>[1]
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
    const mutationDefaults = getPutTagsResourceArnMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsageplansUsageplanIdUsageStartDateEndDateQueryKey(
  params: Parameters<typeof client.usageplans>[0],
  options: Parameters<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'usageplans',
    '/usageplans/{usageplanId}/usage#startDate&endDate',
    params,
    keyArgs,
  ] as const
}

export function getUsageplansUsageplanIdUsageStartDateEndDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  options: Parameters<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsageplansUsageplanIdUsageStartDateEndDateQueryKey>
  >({
    queryKey: getUsageplansUsageplanIdUsageStartDateEndDateQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .usageplans(params)
        ['usage#startDate&endDate'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsageplansUsageplanIdUsageStartDateEndDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.usageplans>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsageplansUsageplanIdUsageStartDateEndDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUsageplansUsageplanIdUsageStartDateEndDateQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApikeysModeImportFormatMutationKey() {
  return ['apikeys#mode=import&format', '/apikeys#mode=import&format', 'POST'] as const
}

export function getPostApikeysModeImportFormatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apikeys#mode=import&format']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['apikeys#mode=import&format']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['apikeys#mode=import&format']['post']>[0]
      options: Parameters<(typeof client)['apikeys#mode=import&format']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApikeysModeImportFormatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['apikeys#mode=import&format'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApikeysModeImportFormat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apikeys#mode=import&format']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['apikeys#mode=import&format']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['apikeys#mode=import&format']['post']>[0]
            options: Parameters<(typeof client)['apikeys#mode=import&format']['post']>[1]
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
    const mutationDefaults = getPostApikeysModeImportFormatMutationOptions<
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

export function getPostRestapisModeImportMutationKey() {
  return ['restapis#mode=import', '/restapis#mode=import', 'POST'] as const
}

export function getPostRestapisModeImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['restapis#mode=import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['restapis#mode=import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['restapis#mode=import']['post']>[0]
      options: Parameters<(typeof client)['restapis#mode=import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestapisModeImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['restapis#mode=import'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestapisModeImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['restapis#mode=import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['restapis#mode=import']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['restapis#mode=import']['post']>[0]
            options: Parameters<(typeof client)['restapis#mode=import']['post']>[1]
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
    const mutationDefaults = getPostRestapisModeImportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchUsageplansUsageplanIdKeysKeyIdUsageMutationKey() {
  return ['usageplans', '/usageplans/{usageplanId}/keys/{keyId}/usage', 'PATCH'] as const
}

export function getPatchUsageplansUsageplanIdKeysKeyIdUsageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.usageplans>[0],
  params2: Parameters<ReturnType<typeof client.usageplans>['keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsageplansUsageplanIdKeysKeyIdUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .usageplans(params)
        .keys(params2)
        .usage.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUsageplansUsageplanIdKeysKeyIdUsage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.usageplans>[0],
  params2: () => Parameters<ReturnType<typeof client.usageplans>['keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']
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
    const mutationDefaults = getPatchUsageplansUsageplanIdKeysKeyIdUsageMutationOptions<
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
