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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2ApisQueryKey(options?: Parameters<typeof client.v2.apis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis', keyArgs] as const
}

export function getV2ApisQueryOptions(options?: Parameters<typeof client.v2.apis.get>[0]) {
  return {
    queryKey: getV2ApisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.apis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Apis<
  TData = Extract<Awaited<ReturnType<typeof client.v2.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.apis.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.apis.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ApisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ApisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.apis.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.apis.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.apis.put>[0]
            options?: Parameters<typeof client.v2.apis.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.apis.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.apis.post>[0]
            options?: Parameters<typeof client.v2.apis.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/domainnames/{domainName}/apimappings', toValue(params), keyArgs] as const
}

export function getV2DomainnamesDomainNameApimappingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DomainnamesDomainNameApimappingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .domainnames(toValue(params))
        .apimappings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DomainnamesDomainNameApimappingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2DomainnamesDomainNameApimappingsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .domainnames(toValue(params))
          .apimappings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>) {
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
      const { data, error } = await client.v2
        .domainnames(toValue(params))
        .apimappings.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/authorizers', toValue(params), keyArgs] as const
}

export function getV2ApisApiIdAuthorizersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdAuthorizersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .authorizers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdAuthorizersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdAuthorizersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .authorizers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>) {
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
      const { data, error } = await client.v2.apis(toValue(params)).authorizers.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/deployments', toValue(params), keyArgs] as const
}

export function getV2ApisApiIdDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdDeploymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdDeploymentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdDeploymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>) {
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
      const { data, error } = await client.v2.apis(toValue(params)).deployments.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2DomainnamesQueryOptions(
  options?: Parameters<typeof client.v2.domainnames.get>[0],
) {
  return {
    queryKey: getV2DomainnamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.domainnames.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Domainnames<
  TData = Extract<Awaited<ReturnType<typeof client.v2.domainnames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domainnames.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.domainnames.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.domainnames.get>>, { error: null }>['data'],
          ReturnType<typeof getV2DomainnamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.domainnames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2DomainnamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.domainnames.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.domainnames.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.domainnames.post>[0]
            options?: Parameters<typeof client.v2.domainnames.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/integrations', toValue(params), keyArgs] as const
}

export function getV2ApisApiIdIntegrationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdIntegrationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .integrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdIntegrationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdIntegrationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .integrations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>) {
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
      const { data, error } = await client.v2.apis(toValue(params)).integrations.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .integrations(toValue(params2))
        .integrationresponses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .integrations(toValue(params2))
          .integrationresponses.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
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
        .apis(toValue(params))
        .integrations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.apis>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/models', toValue(params), keyArgs] as const
}

export function getV2ApisApiIdModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.apis>['models']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdModelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdModelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .models.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>) {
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
      const { data, error } = await client.v2.apis(toValue(params)).models.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/routes', toValue(params), keyArgs] as const
}

export function getV2ApisApiIdRoutesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdRoutesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .routes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdRoutesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdRoutesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .routes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>) {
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
      const { data, error } = await client.v2.apis(toValue(params)).routes.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/apis/{apiId}/routes/{routeId}/routeresponses',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2ApisApiIdRoutesRouteIdRouteresponsesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2ApisApiIdRoutesRouteIdRouteresponsesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .routes(toValue(params2))
        .routeresponses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdRoutesRouteIdRouteresponsesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2ApisApiIdRoutesRouteIdRouteresponsesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .routes(toValue(params2))
          .routeresponses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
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
        .apis(toValue(params))
        .routes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/stages', toValue(params), keyArgs] as const
}

export function getV2ApisApiIdStagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdStagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .stages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdStagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdStagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .stages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>) {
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
      const { data, error } = await client.v2.apis(toValue(params)).stages.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2VpclinksQueryOptions(options?: Parameters<typeof client.v2.vpclinks.get>[0]) {
  return {
    queryKey: getV2VpclinksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.vpclinks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Vpclinks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.vpclinks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vpclinks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.vpclinks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.vpclinks.get>>, { error: null }>['data'],
          ReturnType<typeof getV2VpclinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.vpclinks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2VpclinksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.vpclinks.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.vpclinks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.vpclinks.post>[0]
            options?: Parameters<typeof client.v2.vpclinks.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['stages']>[0]>,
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
        .apis(toValue(params))
        .stages(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['stages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.apis>['stages']
                >['accesslogsettings']['delete']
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
        { mutationFn?: unknown }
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

export function getV2ApisApiIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
) {
  return ['v2', '/v2/apis/{apiId}', toValue(params)] as const
}

export function getV2ApisApiIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.apis>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ApisApiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV2ApisApiIdMutationKey() {
  return ['v2', '/v2/apis/{apiId}', 'PUT'] as const
}

export function getPutV2ApisApiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>) {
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
      const { data, error } = await client.v2.apis(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>) {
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
      const { data, error } = await client.v2.apis(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>) {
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
      const { data, error } = await client.v2.apis(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0]>,
) {
  return [
    'v2',
    '/v2/domainnames/{domainName}/apimappings/{apiMappingId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2DomainnamesDomainNameApimappingsApiMappingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2DomainnamesDomainNameApimappingsApiMappingIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .domainnames(toValue(params))
        .apimappings(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DomainnamesDomainNameApimappingsApiMappingIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2DomainnamesDomainNameApimappingsApiMappingIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .domainnames(toValue(params))
          .apimappings(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0]>,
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
        .domainnames(toValue(params))
        .apimappings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0]>,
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
        .domainnames(toValue(params))
        .apimappings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0]>,
) {
  return [
    'v2',
    '/v2/apis/{apiId}/authorizers/{authorizerId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2ApisApiIdAuthorizersAuthorizerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdAuthorizersAuthorizerIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .authorizers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdAuthorizersAuthorizerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdAuthorizersAuthorizerIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .authorizers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0]>,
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
        .apis(toValue(params))
        .authorizers(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0]>,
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
      const { data, error } = await client.v2
        .apis(toValue(params))
        .authorizers(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>) {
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
      const { data, error } = await client.v2.apis(toValue(params)).cors.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0]>,
) {
  return [
    'v2',
    '/v2/apis/{apiId}/deployments/{deploymentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2ApisApiIdDeploymentsDeploymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdDeploymentsDeploymentIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .deployments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdDeploymentsDeploymentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdDeploymentsDeploymentIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .deployments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0]>,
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
        .apis(toValue(params))
        .deployments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0]>,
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
      const { data, error } = await client.v2
        .apis(toValue(params))
        .deployments(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
) {
  return ['v2', '/v2/domainnames/{domainName}', toValue(params)] as const
}

export function getV2DomainnamesDomainNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.domainnames>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DomainnamesDomainNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .domainnames(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DomainnamesDomainNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2DomainnamesDomainNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .domainnames(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>) {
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
      const { data, error } = await client.v2.domainnames(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>) {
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
      const { data, error } = await client.v2.domainnames(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domainnames>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
) {
  return [
    'v2',
    '/v2/apis/{apiId}/integrations/{integrationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2ApisApiIdIntegrationsIntegrationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdIntegrationsIntegrationIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .integrations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdIntegrationsIntegrationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdIntegrationsIntegrationIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .integrations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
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
        .apis(toValue(params))
        .integrations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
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
        .apis(toValue(params))
        .integrations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
    >[0]
  >,
) {
  return [
    'v2',
    '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses/{integrationResponseId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .integrations(toValue(params2))
        .integrationresponses(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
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
                    ReturnType<typeof client.v2.apis>['integrations']
                  >['integrationresponses']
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
                    ReturnType<typeof client.v2.apis>['integrations']
                  >['integrationresponses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .integrations(toValue(params2))
          .integrationresponses(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
    >[0]
  >,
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
        .apis(toValue(params))
        .integrations(toValue(params2))
        .integrationresponses(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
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
                ReturnType<
                  ReturnType<typeof client.v2.apis>['integrations']
                >['integrationresponses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.apis>['integrations']
                >['integrationresponses']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
    >[0]
  >,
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
        .apis(toValue(params))
        .integrations(toValue(params2))
        .integrationresponses(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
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
                ReturnType<
                  ReturnType<typeof client.v2.apis>['integrations']
                >['integrationresponses']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.apis>['integrations']
                >['integrationresponses']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['models']>[0]>,
) {
  return ['v2', '/v2/apis/{apiId}/models/{modelId}', toValue(params), toValue(params2)] as const
}

export function getV2ApisApiIdModelsModelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['models']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdModelsModelIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .models(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['models']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdModelsModelIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdModelsModelIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .models(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['models']>[0]>,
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
      const { data, error } = await client.v2
        .apis(toValue(params))
        .models(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['models']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['models']>[0]>,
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
      const { data, error } = await client.v2
        .apis(toValue(params))
        .models(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['models']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
) {
  return ['v2', '/v2/apis/{apiId}/routes/{routeId}', toValue(params), toValue(params2)] as const
}

export function getV2ApisApiIdRoutesRouteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdRoutesRouteIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .routes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdRoutesRouteIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdRoutesRouteIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .routes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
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
      const { data, error } = await client.v2
        .apis(toValue(params))
        .routes(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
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
      const { data, error } = await client.v2
        .apis(toValue(params))
        .routes(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']>[0]
  >,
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
        .apis(toValue(params))
        .routes(toValue(params2))
        .requestparameters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0]
  >,
) {
  return [
    'v2',
    '/v2/apis/{apiId}/routes/{routeId}/routeresponses/{routeResponseId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .routes(toValue(params2))
        .routeresponses(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .routes(toValue(params2))
          .routeresponses(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0]
  >,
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
        .apis(toValue(params))
        .routes(toValue(params2))
        .routeresponses(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0]
  >,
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
        .apis(toValue(params))
        .routes(toValue(params2))
        .routeresponses(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['routes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['stages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']>[0]
  >,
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
        .apis(toValue(params))
        .stages(toValue(params2))
        .routesettings(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['stages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['stages']>[0]>,
) {
  return ['v2', '/v2/apis/{apiId}/stages/{stageName}', toValue(params), toValue(params2)] as const
}

export function getV2ApisApiIdStagesStageNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['stages']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdStagesStageNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .stages(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['stages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdStagesStageNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdStagesStageNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .stages(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['stages']>[0]>,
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
      const { data, error } = await client.v2
        .apis(toValue(params))
        .stages(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['stages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['stages']>[0]>,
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
      const { data, error } = await client.v2
        .apis(toValue(params))
        .stages(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['stages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']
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

export function getV2VpclinksVpcLinkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.vpclinks>[0]>,
) {
  return ['v2', '/v2/vpclinks/{vpcLinkId}', toValue(params)] as const
}

export function getV2VpclinksVpcLinkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.vpclinks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.vpclinks>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2VpclinksVpcLinkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .vpclinks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.vpclinks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2VpclinksVpcLinkIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2VpclinksVpcLinkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .vpclinks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.vpclinks>[0]>) {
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
      const { data, error } = await client.v2.vpclinks(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.vpclinks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.vpclinks>[0]>) {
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
      const { data, error } = await client.v2.vpclinks(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.vpclinks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['stages']>[0]>,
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
        .apis(toValue(params))
        .stages(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['stages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['models']>[0]>,
) {
  return [
    'v2',
    '/v2/apis/{apiId}/models/{modelId}/template',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2ApisApiIdModelsModelIdTemplateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['models']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2ApisApiIdModelsModelIdTemplateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .apis(toValue(params))
        .models(toValue(params2))
        .template.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.apis>['models']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ApisApiIdModelsModelIdTemplateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2ApisApiIdModelsModelIdTemplateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .apis(toValue(params))
          .models(toValue(params2))
          .template.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2TagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tags>[0]>,
) {
  return ['v2', '/v2/tags/{resource-arn}', toValue(params)] as const
}

export function getV2TagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2TagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2TagsResourceArnMutationKey() {
  return ['v2', '/v2/tags/{resource-arn}', 'POST'] as const
}

export function getPostV2TagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.tags>[0]>) {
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
      const { data, error } = await client.v2.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
