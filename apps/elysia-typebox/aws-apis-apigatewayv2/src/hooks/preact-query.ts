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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2ApisQueryKey(options?: Parameters<typeof client.v2.apis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis', keyArgs] as const
}

export function getV2ApisQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apis.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.apis.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.apis.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisQueryKey>
  >({
    queryKey: getV2ApisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.apis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Apis<
  TData = Extract<Awaited<ReturnType<typeof client.v2.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.apis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ApisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Apis<
  TData = Extract<Awaited<ReturnType<typeof client.v2.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.apis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ApisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2ApisMutationKey() {
  return ['v2', '/v2/apis', 'PUT'] as const
}

export function getPutV2ApisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apis.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.apis.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.apis.put>[0]
      options?: Parameters<typeof client.v2.apis.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ApisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2Apis<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apis.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.apis.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.apis.put>[0]
          options?: Parameters<typeof client.v2.apis.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ApisMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ApisMutationKey() {
  return ['v2', '/v2/apis', 'POST'] as const
}

export function getPostV2ApisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apis.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.apis.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.apis.post>[0]
      options?: Parameters<typeof client.v2.apis.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ApisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Apis<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.apis.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.apis.post>[0]
          options?: Parameters<typeof client.v2.apis.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ApisMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DomainnamesDomainNameApimappingsQueryKey(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/domainnames/{domainName}/apimappings', params, keyArgs] as const
}

export function getV2DomainnamesDomainNameApimappingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DomainnamesDomainNameApimappingsQueryKey>
  >({
    queryKey: getV2DomainnamesDomainNameApimappingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .domainnames(params)
        .apimappings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DomainnamesDomainNameApimappings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DomainnamesDomainNameApimappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DomainnamesDomainNameApimappingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DomainnamesDomainNameApimappings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DomainnamesDomainNameApimappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DomainnamesDomainNameApimappingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2DomainnamesDomainNameApimappingsMutationKey() {
  return ['v2', '/v2/domainnames/{domainName}/apimappings', 'POST'] as const
}

export function getPostV2DomainnamesDomainNameApimappingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.domainnames>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DomainnamesDomainNameApimappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.domainnames(params).apimappings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DomainnamesDomainNameApimappings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DomainnamesDomainNameApimappingsMutationOptions<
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

export function getV2ApisApiIdAuthorizersQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/authorizers', params, keyArgs] as const
}

export function getV2ApisApiIdAuthorizersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdAuthorizersQueryKey>
  >({
    queryKey: getV2ApisApiIdAuthorizersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .authorizers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdAuthorizers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdAuthorizersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdAuthorizersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdAuthorizers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdAuthorizersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdAuthorizersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ApisApiIdAuthorizersMutationKey() {
  return ['v2', '/v2/apis/{apiId}/authorizers', 'POST'] as const
}

export function getPostV2ApisApiIdAuthorizersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.apis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ApisApiIdAuthorizersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).authorizers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ApisApiIdAuthorizers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ApisApiIdAuthorizersMutationOptions<TError, TOnMutateResult>(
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

export function getV2ApisApiIdDeploymentsQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/deployments', params, keyArgs] as const
}

export function getV2ApisApiIdDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdDeploymentsQueryKey>
  >({
    queryKey: getV2ApisApiIdDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ApisApiIdDeploymentsMutationKey() {
  return ['v2', '/v2/apis/{apiId}/deployments', 'POST'] as const
}

export function getPostV2ApisApiIdDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.apis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.apis>['deployments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ApisApiIdDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ApisApiIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.apis>['deployments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ApisApiIdDeploymentsMutationOptions<TError, TOnMutateResult>(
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

export function getV2DomainnamesQueryKey(
  options?: Parameters<typeof client.v2.domainnames.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/domainnames', keyArgs] as const
}

export function getV2DomainnamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.domainnames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domainnames.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.domainnames.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.domainnames.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2DomainnamesQueryKey>
  >({
    queryKey: getV2DomainnamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.domainnames.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Domainnames<
  TData = Extract<Awaited<ReturnType<typeof client.v2.domainnames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domainnames.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.domainnames.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2DomainnamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.domainnames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2DomainnamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Domainnames<
  TData = Extract<Awaited<ReturnType<typeof client.v2.domainnames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domainnames.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.domainnames.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2DomainnamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.domainnames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2DomainnamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2DomainnamesMutationKey() {
  return ['v2', '/v2/domainnames', 'POST'] as const
}

export function getPostV2DomainnamesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domainnames.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.domainnames.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.domainnames.post>[0]
      options?: Parameters<typeof client.v2.domainnames.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DomainnamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.domainnames.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Domainnames<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domainnames.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.domainnames.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.domainnames.post>[0]
          options?: Parameters<typeof client.v2.domainnames.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DomainnamesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ApisApiIdIntegrationsQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/integrations', params, keyArgs] as const
}

export function getV2ApisApiIdIntegrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdIntegrationsQueryKey>
  >({
    queryKey: getV2ApisApiIdIntegrationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .integrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdIntegrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdIntegrationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdIntegrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdIntegrationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ApisApiIdIntegrationsMutationKey() {
  return ['v2', '/v2/apis/{apiId}/integrations', 'POST'] as const
}

export function getPostV2ApisApiIdIntegrationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.apis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.apis>['integrations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ApisApiIdIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ApisApiIdIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.apis>['integrations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ApisApiIdIntegrationsMutationOptions<TError, TOnMutateResult>(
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

export function getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.apis>['integrations']
          >['integrationresponses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesQueryKey>
  >({
    queryKey: getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .integrations(params2)
        .integrationresponses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdIntegrationsIntegrationIdIntegrationresponses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.apis>['integrations']
              >['integrationresponses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdIntegrationsIntegrationIdIntegrationresponses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.apis>['integrations']
              >['integrationresponses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesMutationKey() {
  return [
    'v2',
    '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses',
    'POST',
  ] as const
}

export function getPostV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.apis>['integrations']
        >['integrationresponses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.apis>['integrations']
          >['integrationresponses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.apis>['integrations']
        >['integrationresponses']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.apis>['integrations']
        >['integrationresponses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .integrations(params2)
        .integrationresponses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ApisApiIdIntegrationsIntegrationIdIntegrationresponses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.apis>['integrations']
        >['integrationresponses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.apis>['integrations']
              >['integrationresponses']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.apis>['integrations']
            >['integrationresponses']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.apis>['integrations']
            >['integrationresponses']['post']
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
    getPostV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesMutationOptions<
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

export function getV2ApisApiIdModelsQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/models', params, keyArgs] as const
}

export function getV2ApisApiIdModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['models']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdModelsQueryKey>
  >({
    queryKey: getV2ApisApiIdModelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ApisApiIdModelsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ApisApiIdModelsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ApisApiIdModelsMutationKey() {
  return ['v2', '/v2/apis/{apiId}/models', 'POST'] as const
}

export function getPostV2ApisApiIdModelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.apis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.apis>['models']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.apis>['models']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ApisApiIdModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ApisApiIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.apis>['models']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.apis>['models']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ApisApiIdModelsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ApisApiIdRoutesQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/routes', params, keyArgs] as const
}

export function getV2ApisApiIdRoutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdRoutesQueryKey>
  >({
    queryKey: getV2ApisApiIdRoutesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .routes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdRoutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ApisApiIdRoutesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdRoutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ApisApiIdRoutesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ApisApiIdRoutesMutationKey() {
  return ['v2', '/v2/apis/{apiId}/routes', 'POST'] as const
}

export function getPostV2ApisApiIdRoutesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.apis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.apis>['routes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ApisApiIdRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).routes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ApisApiIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.apis>['routes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ApisApiIdRoutesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ApisApiIdRoutesRouteIdRouteresponsesQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/apis/{apiId}/routes/{routeId}/routeresponses',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2ApisApiIdRoutesRouteIdRouteresponsesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdRoutesRouteIdRouteresponsesQueryKey>
  >({
    queryKey: getV2ApisApiIdRoutesRouteIdRouteresponsesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .routes(params2)
        .routeresponses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdRoutesRouteIdRouteresponses<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdRoutesRouteIdRouteresponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdRoutesRouteIdRouteresponsesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdRoutesRouteIdRouteresponses<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdRoutesRouteIdRouteresponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdRoutesRouteIdRouteresponsesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ApisApiIdRoutesRouteIdRouteresponsesMutationKey() {
  return ['v2', '/v2/apis/{apiId}/routes/{routeId}/routeresponses', 'POST'] as const
}

export function getPostV2ApisApiIdRoutesRouteIdRouteresponsesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ApisApiIdRoutesRouteIdRouteresponsesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .routes(params2)
        .routeresponses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ApisApiIdRoutesRouteIdRouteresponses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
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
  const mutationDefaults = getPostV2ApisApiIdRoutesRouteIdRouteresponsesMutationOptions<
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

export function getV2ApisApiIdStagesQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/stages', params, keyArgs] as const
}

export function getV2ApisApiIdStagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdStagesQueryKey>
  >({
    queryKey: getV2ApisApiIdStagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .stages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdStages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdStagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ApisApiIdStagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdStages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdStagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ApisApiIdStagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ApisApiIdStagesMutationKey() {
  return ['v2', '/v2/apis/{apiId}/stages', 'POST'] as const
}

export function getPostV2ApisApiIdStagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.apis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.apis>['stages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ApisApiIdStagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).stages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ApisApiIdStages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.apis>['stages']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ApisApiIdStagesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2VpclinksQueryKey(options?: Parameters<typeof client.v2.vpclinks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/vpclinks', keyArgs] as const
}

export function getV2VpclinksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.vpclinks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vpclinks.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.vpclinks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.vpclinks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2VpclinksQueryKey>
  >({
    queryKey: getV2VpclinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.vpclinks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Vpclinks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.vpclinks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vpclinks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.vpclinks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VpclinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.vpclinks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2VpclinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Vpclinks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.vpclinks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vpclinks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.vpclinks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VpclinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.vpclinks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2VpclinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2VpclinksMutationKey() {
  return ['v2', '/v2/vpclinks', 'POST'] as const
}

export function getPostV2VpclinksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vpclinks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.vpclinks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.vpclinks.post>[0]
      options?: Parameters<typeof client.v2.vpclinks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VpclinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vpclinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Vpclinks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vpclinks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.vpclinks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.vpclinks.post>[0]
          options?: Parameters<typeof client.v2.vpclinks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VpclinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ApisApiIdStagesStageNameAccesslogsettingsMutationKey() {
  return ['v2', '/v2/apis/{apiId}/stages/{stageName}/accesslogsettings', 'DELETE'] as const
}

export function getDeleteV2ApisApiIdStagesStageNameAccesslogsettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ApisApiIdStagesStageNameAccesslogsettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .stages(params2)
        .accesslogsettings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiIdStagesStageNameAccesslogsettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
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
  const mutationDefaults = getDeleteV2ApisApiIdStagesStageNameAccesslogsettingsMutationOptions<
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

export function getV2ApisApiIdQueryKey(params: Parameters<typeof client.v2.apis>[0]) {
  return ['v2', '/v2/apis/{apiId}', params] as const
}

export function getV2ApisApiIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdQueryKey>
  >({
    queryKey: getV2ApisApiIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ApisApiIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ApisApiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ApisApiIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2ApisApiIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}', 'PUT'] as const
}

export function getPutV2ApisApiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.apis>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.apis>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.apis>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ApisApiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.apis>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.apis>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ApisApiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ApisApiIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}', 'DELETE'] as const
}

export function getDeleteV2ApisApiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.apis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.apis>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.apis>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ApisApiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.apis>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.apis>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ApisApiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2ApisApiIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}', 'PATCH'] as const
}

export function getPatchV2ApisApiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.apis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.apis>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.apis>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2ApisApiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.apis>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2.apis>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2ApisApiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DomainnamesDomainNameApimappingsApiMappingIdQueryKey(
  params: Parameters<typeof client.v2.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0],
) {
  return ['v2', '/v2/domainnames/{domainName}/apimappings/{apiMappingId}', params, params2] as const
}

export function getV2DomainnamesDomainNameApimappingsApiMappingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DomainnamesDomainNameApimappingsApiMappingIdQueryKey>
  >({
    queryKey: getV2DomainnamesDomainNameApimappingsApiMappingIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .domainnames(params)
        .apimappings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DomainnamesDomainNameApimappingsApiMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DomainnamesDomainNameApimappingsApiMappingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DomainnamesDomainNameApimappingsApiMappingIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DomainnamesDomainNameApimappingsApiMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DomainnamesDomainNameApimappingsApiMappingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DomainnamesDomainNameApimappingsApiMappingIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2DomainnamesDomainNameApimappingsApiMappingIdMutationKey() {
  return ['v2', '/v2/domainnames/{domainName}/apimappings/{apiMappingId}', 'DELETE'] as const
}

export function getDeleteV2DomainnamesDomainNameApimappingsApiMappingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2DomainnamesDomainNameApimappingsApiMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .domainnames(params)
        .apimappings(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2DomainnamesDomainNameApimappingsApiMappingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']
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
  const mutationDefaults = getDeleteV2DomainnamesDomainNameApimappingsApiMappingIdMutationOptions<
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

export function getPatchV2DomainnamesDomainNameApimappingsApiMappingIdMutationKey() {
  return ['v2', '/v2/domainnames/{domainName}/apimappings/{apiMappingId}', 'PATCH'] as const
}

export function getPatchV2DomainnamesDomainNameApimappingsApiMappingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2DomainnamesDomainNameApimappingsApiMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .domainnames(params)
        .apimappings(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2DomainnamesDomainNameApimappingsApiMappingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']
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
  const mutationDefaults = getPatchV2DomainnamesDomainNameApimappingsApiMappingIdMutationOptions<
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

export function getV2ApisApiIdAuthorizersAuthorizerIdQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/authorizers/{authorizerId}', params, params2] as const
}

export function getV2ApisApiIdAuthorizersAuthorizerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdAuthorizersAuthorizerIdQueryKey>
  >({
    queryKey: getV2ApisApiIdAuthorizersAuthorizerIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .authorizers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdAuthorizersAuthorizerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdAuthorizersAuthorizerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdAuthorizersAuthorizerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdAuthorizersAuthorizerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdAuthorizersAuthorizerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdAuthorizersAuthorizerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2ApisApiIdAuthorizersAuthorizerIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}/authorizers/{authorizerId}', 'DELETE'] as const
}

export function getDeleteV2ApisApiIdAuthorizersAuthorizerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ApisApiIdAuthorizersAuthorizerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .authorizers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']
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
  const mutationDefaults = getDeleteV2ApisApiIdAuthorizersAuthorizerIdMutationOptions<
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

export function getPatchV2ApisApiIdAuthorizersAuthorizerIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}/authorizers/{authorizerId}', 'PATCH'] as const
}

export function getPatchV2ApisApiIdAuthorizersAuthorizerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2ApisApiIdAuthorizersAuthorizerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).authorizers(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2ApisApiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']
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
  const mutationDefaults = getPatchV2ApisApiIdAuthorizersAuthorizerIdMutationOptions<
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

export function getDeleteV2ApisApiIdCorsMutationKey() {
  return ['v2', '/v2/apis/{apiId}/cors', 'DELETE'] as const
}

export function getDeleteV2ApisApiIdCorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['cors']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.apis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.apis>['cors']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.apis>['cors']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.apis>['cors']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ApisApiIdCorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).cors.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiIdCors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['cors']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.apis>['cors']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.apis>['cors']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.apis>['cors']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ApisApiIdCorsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ApisApiIdDeploymentsDeploymentIdQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/deployments/{deploymentId}', params, params2] as const
}

export function getV2ApisApiIdDeploymentsDeploymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdDeploymentsDeploymentIdQueryKey>
  >({
    queryKey: getV2ApisApiIdDeploymentsDeploymentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .deployments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdDeploymentsDeploymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdDeploymentsDeploymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdDeploymentsDeploymentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdDeploymentsDeploymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdDeploymentsDeploymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdDeploymentsDeploymentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2ApisApiIdDeploymentsDeploymentIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}/deployments/{deploymentId}', 'DELETE'] as const
}

export function getDeleteV2ApisApiIdDeploymentsDeploymentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ApisApiIdDeploymentsDeploymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .deployments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']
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
  const mutationDefaults = getDeleteV2ApisApiIdDeploymentsDeploymentIdMutationOptions<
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

export function getPatchV2ApisApiIdDeploymentsDeploymentIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}/deployments/{deploymentId}', 'PATCH'] as const
}

export function getPatchV2ApisApiIdDeploymentsDeploymentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2ApisApiIdDeploymentsDeploymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).deployments(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2ApisApiIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']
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
  const mutationDefaults = getPatchV2ApisApiIdDeploymentsDeploymentIdMutationOptions<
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

export function getV2DomainnamesDomainNameQueryKey(
  params: Parameters<typeof client.v2.domainnames>[0],
) {
  return ['v2', '/v2/domainnames/{domainName}', params] as const
}

export function getV2DomainnamesDomainNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: Parameters<ReturnType<typeof client.v2.domainnames>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DomainnamesDomainNameQueryKey>
  >({
    queryKey: getV2DomainnamesDomainNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .domainnames(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DomainnamesDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DomainnamesDomainNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.domainnames>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DomainnamesDomainNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DomainnamesDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DomainnamesDomainNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.domainnames>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DomainnamesDomainNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2DomainnamesDomainNameMutationKey() {
  return ['v2', '/v2/domainnames/{domainName}', 'DELETE'] as const
}

export function getDeleteV2DomainnamesDomainNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.domainnames>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.domainnames>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.domainnames>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2DomainnamesDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.domainnames(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2DomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.domainnames>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.domainnames>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2DomainnamesDomainNameMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2DomainnamesDomainNameMutationKey() {
  return ['v2', '/v2/domainnames/{domainName}', 'PATCH'] as const
}

export function getPatchV2DomainnamesDomainNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.domainnames>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.domainnames>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.domainnames>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2DomainnamesDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.domainnames(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2DomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.domainnames>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2.domainnames>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2DomainnamesDomainNameMutationOptions<TError, TOnMutateResult>(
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

export function getV2ApisApiIdIntegrationsIntegrationIdQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/integrations/{integrationId}', params, params2] as const
}

export function getV2ApisApiIdIntegrationsIntegrationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdIntegrationsIntegrationIdQueryKey>
  >({
    queryKey: getV2ApisApiIdIntegrationsIntegrationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .integrations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdIntegrationsIntegrationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdIntegrationsIntegrationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdIntegrationsIntegrationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdIntegrationsIntegrationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdIntegrationsIntegrationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdIntegrationsIntegrationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2ApisApiIdIntegrationsIntegrationIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}/integrations/{integrationId}', 'DELETE'] as const
}

export function getDeleteV2ApisApiIdIntegrationsIntegrationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ApisApiIdIntegrationsIntegrationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .integrations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiIdIntegrationsIntegrationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']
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
  const mutationDefaults = getDeleteV2ApisApiIdIntegrationsIntegrationIdMutationOptions<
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

export function getPatchV2ApisApiIdIntegrationsIntegrationIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}/integrations/{integrationId}', 'PATCH'] as const
}

export function getPatchV2ApisApiIdIntegrationsIntegrationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2ApisApiIdIntegrationsIntegrationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .integrations(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2ApisApiIdIntegrationsIntegrationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']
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
  const mutationDefaults = getPatchV2ApisApiIdIntegrationsIntegrationIdMutationOptions<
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

export function getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
  >[0],
) {
  return [
    'v2',
    '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses/{integrationResponseId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdQueryKey
    >
  >({
    queryKey:
      getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .integrations(params2)
        .integrationresponses(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.apis>['integrations']
                >['integrationresponses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.apis>['integrations']
                >['integrationresponses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdMutationKey() {
  return [
    'v2',
    '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses/{integrationResponseId}',
    'DELETE',
  ] as const
}

export function getDeleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .integrations(params2)
        .integrationresponses(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.apis>['integrations']
                >['integrationresponses']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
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
    getDeleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdMutationOptions<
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

export function getPatchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdMutationKey() {
  return [
    'v2',
    '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses/{integrationResponseId}',
    'PATCH',
  ] as const
}

export function getPatchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .integrations(params2)
        .integrationresponses(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.apis>['integrations']
                >['integrationresponses']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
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
    getPatchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdMutationOptions<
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

export function getV2ApisApiIdModelsModelIdQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/models/{modelId}', params, params2] as const
}

export function getV2ApisApiIdModelsModelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdModelsModelIdQueryKey>
  >({
    queryKey: getV2ApisApiIdModelsModelIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .models(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdModelsModelIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdModelsModelIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2ApisApiIdModelsModelIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}/models/{modelId}', 'DELETE'] as const
}

export function getDeleteV2ApisApiIdModelsModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ApisApiIdModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).models(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiIdModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ApisApiIdModelsModelIdMutationOptions<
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

export function getPatchV2ApisApiIdModelsModelIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}/models/{modelId}', 'PATCH'] as const
}

export function getPatchV2ApisApiIdModelsModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2ApisApiIdModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).models(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2ApisApiIdModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2ApisApiIdModelsModelIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2ApisApiIdRoutesRouteIdQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/routes/{routeId}', params, params2] as const
}

export function getV2ApisApiIdRoutesRouteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdRoutesRouteIdQueryKey>
  >({
    queryKey: getV2ApisApiIdRoutesRouteIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .routes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdRoutesRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdRoutesRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdRoutesRouteIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdRoutesRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdRoutesRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdRoutesRouteIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2ApisApiIdRoutesRouteIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}/routes/{routeId}', 'DELETE'] as const
}

export function getDeleteV2ApisApiIdRoutesRouteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ApisApiIdRoutesRouteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).routes(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiIdRoutesRouteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ApisApiIdRoutesRouteIdMutationOptions<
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

export function getPatchV2ApisApiIdRoutesRouteIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}/routes/{routeId}', 'PATCH'] as const
}

export function getPatchV2ApisApiIdRoutesRouteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2ApisApiIdRoutesRouteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).routes(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2ApisApiIdRoutesRouteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2ApisApiIdRoutesRouteIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKeyMutationKey() {
  return [
    'v2',
    '/v2/apis/{apiId}/routes/{routeId}/requestparameters/{requestParameterKey}',
    'DELETE',
  ] as const
}

export function getDeleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .routes(params2)
        .requestparameters(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']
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
    getDeleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKeyMutationOptions<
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

export function getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0],
) {
  return [
    'v2',
    '/v2/apis/{apiId}/routes/{routeId}/routeresponses/{routeResponseId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdQueryKey>
  >({
    queryKey: getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .routes(params2)
        .routeresponses(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdQueryOptions<TData, TError>(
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

export function useSuspenseV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdQueryOptions<TData, TError>(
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

export function getDeleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdMutationKey() {
  return [
    'v2',
    '/v2/apis/{apiId}/routes/{routeId}/routeresponses/{routeResponseId}',
    'DELETE',
  ] as const
}

export function getDeleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .routes(params2)
        .routeresponses(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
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
    getDeleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdMutationOptions<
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

export function getPatchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdMutationKey() {
  return [
    'v2',
    '/v2/apis/{apiId}/routes/{routeId}/routeresponses/{routeResponseId}',
    'PATCH',
  ] as const
}

export function getPatchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .routes(params2)
        .routeresponses(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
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
    getPatchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdMutationOptions<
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

export function getDeleteV2ApisApiIdStagesStageNameRoutesettingsRouteKeyMutationKey() {
  return ['v2', '/v2/apis/{apiId}/stages/{stageName}/routesettings/{routeKey}', 'DELETE'] as const
}

export function getDeleteV2ApisApiIdStagesStageNameRoutesettingsRouteKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ApisApiIdStagesStageNameRoutesettingsRouteKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .stages(params2)
        .routesettings(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiIdStagesStageNameRoutesettingsRouteKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']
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
  const mutationDefaults = getDeleteV2ApisApiIdStagesStageNameRoutesettingsRouteKeyMutationOptions<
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

export function getV2ApisApiIdStagesStageNameQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/stages/{stageName}', params, params2] as const
}

export function getV2ApisApiIdStagesStageNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdStagesStageNameQueryKey>
  >({
    queryKey: getV2ApisApiIdStagesStageNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .stages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdStagesStageName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdStagesStageNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdStagesStageNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdStagesStageName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdStagesStageNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdStagesStageNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2ApisApiIdStagesStageNameMutationKey() {
  return ['v2', '/v2/apis/{apiId}/stages/{stageName}', 'DELETE'] as const
}

export function getDeleteV2ApisApiIdStagesStageNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ApisApiIdStagesStageNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).stages(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiIdStagesStageName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ApisApiIdStagesStageNameMutationOptions<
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

export function getPatchV2ApisApiIdStagesStageNameMutationKey() {
  return ['v2', '/v2/apis/{apiId}/stages/{stageName}', 'PATCH'] as const
}

export function getPatchV2ApisApiIdStagesStageNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2ApisApiIdStagesStageNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.apis(params).stages(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2ApisApiIdStagesStageName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2ApisApiIdStagesStageNameMutationOptions<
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

export function getV2VpclinksVpcLinkIdQueryKey(params: Parameters<typeof client.v2.vpclinks>[0]) {
  return ['v2', '/v2/vpclinks/{vpcLinkId}', params] as const
}

export function getV2VpclinksVpcLinkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vpclinks>[0],
  options?: Parameters<ReturnType<typeof client.v2.vpclinks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VpclinksVpcLinkIdQueryKey>
  >({
    queryKey: getV2VpclinksVpcLinkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .vpclinks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2VpclinksVpcLinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vpclinks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VpclinksVpcLinkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vpclinks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2VpclinksVpcLinkIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VpclinksVpcLinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vpclinks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VpclinksVpcLinkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.vpclinks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2VpclinksVpcLinkIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2VpclinksVpcLinkIdMutationKey() {
  return ['v2', '/v2/vpclinks/{vpcLinkId}', 'DELETE'] as const
}

export function getDeleteV2VpclinksVpcLinkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.vpclinks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.vpclinks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.vpclinks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2VpclinksVpcLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vpclinks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2VpclinksVpcLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.vpclinks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.vpclinks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.vpclinks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2VpclinksVpcLinkIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2VpclinksVpcLinkIdMutationKey() {
  return ['v2', '/v2/vpclinks/{vpcLinkId}', 'PATCH'] as const
}

export function getPatchV2VpclinksVpcLinkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.vpclinks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.vpclinks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.vpclinks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2VpclinksVpcLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.vpclinks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2VpclinksVpcLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.vpclinks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.vpclinks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2.vpclinks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2VpclinksVpcLinkIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2ApisApiIdStagesStageNameCacheAuthorizersMutationKey() {
  return ['v2', '/v2/apis/{apiId}/stages/{stageName}/cache/authorizers', 'DELETE'] as const
}

export function getDeleteV2ApisApiIdStagesStageNameCacheAuthorizersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['stages']>['cache']['authorizers']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['cache']['authorizers']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.apis>['stages']>['cache']['authorizers']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.apis>['stages']>['cache']['authorizers']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ApisApiIdStagesStageNameCacheAuthorizersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .apis(params)
        .stages(params2)
        .cache.authorizers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiIdStagesStageNameCacheAuthorizers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['stages']>['cache']['authorizers']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.apis>['stages']
              >['cache']['authorizers']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.apis>['stages']
            >['cache']['authorizers']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.apis>['stages']
            >['cache']['authorizers']['delete']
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
  const mutationDefaults = getDeleteV2ApisApiIdStagesStageNameCacheAuthorizersMutationOptions<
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

export function getV2ApisApiIdModelsModelIdTemplateQueryKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/models/{modelId}/template', params, params2] as const
}

export function getV2ApisApiIdModelsModelIdTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ApisApiIdModelsModelIdTemplateQueryKey>
  >({
    queryKey: getV2ApisApiIdModelsModelIdTemplateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .apis(params)
        .models(params2)
        .template.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ApisApiIdModelsModelIdTemplate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdModelsModelIdTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ApisApiIdModelsModelIdTemplateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ApisApiIdModelsModelIdTemplate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ApisApiIdModelsModelIdTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ApisApiIdModelsModelIdTemplateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2TagsResourceArnQueryKey(params: Parameters<typeof client.v2.tags>[0]) {
  return ['v2', '/v2/tags/{resource-arn}', params] as const
}

export function getV2TagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.tags>[0],
  options?: Parameters<ReturnType<typeof client.v2.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2TagsResourceArnQueryKey>
  >({
    queryKey: getV2TagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2TagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2TagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2TagsResourceArnMutationKey() {
  return ['v2', '/v2/tags/{resource-arn}', 'POST'] as const
}

export function getPostV2TagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.tags>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
