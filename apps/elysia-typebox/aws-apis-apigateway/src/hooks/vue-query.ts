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

export function getApikeysQueryOptions(options?: Parameters<typeof client.apikeys.get>[0]) {
  return {
    queryKey: getApikeysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apikeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApikeys<
  TData = Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apikeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
          ReturnType<typeof getApikeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apikeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApikeysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apikeys.get({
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

export function usePostApikeys<
  TError = Exclude<Awaited<ReturnType<typeof client.apikeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.apikeys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.apikeys.post>[0]
            options?: Parameters<typeof client.apikeys.post>[1]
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
  const mutationDefaults = getPostApikeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRestapisRestapiIdAuthorizersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/authorizers', toValue(params), keyArgs] as const
}

export function getRestapisRestapiIdAuthorizersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['get']>[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdAuthorizersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .authorizers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdAuthorizers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdAuthorizersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestapisRestapiIdAuthorizersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .authorizers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>) {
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
      const { data, error } = await client.restapis(toValue(params)).authorizers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestapisRestapiIdAuthorizers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestapisRestapiIdAuthorizersMutationOptions<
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

export function getDomainnamesDomainNameBasepathmappingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  options?: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'domainnames',
    '/domainnames/{domain_name}/basepathmappings',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDomainnamesDomainNameBasepathmappingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  options?: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainnamesDomainNameBasepathmappingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domainnames(toValue(params))
        .basepathmappings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainnamesDomainNameBasepathmappings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainnamesDomainNameBasepathmappingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDomainnamesDomainNameBasepathmappingsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domainnames(toValue(params))
          .basepathmappings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>) {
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
      const { data, error } = await client
        .domainnames(toValue(params))
        .basepathmappings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainnamesDomainNameBasepathmappings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomainnamesDomainNameBasepathmappingsMutationOptions<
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

export function getRestapisRestapiIdDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/deployments', toValue(params), keyArgs] as const
}

export function getRestapisRestapiIdDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['deployments']['get']>[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdDeploymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestapisRestapiIdDeploymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>) {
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
      const { data, error } = await client.restapis(toValue(params)).deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestapisRestapiIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestapisRestapiIdDeploymentsMutationOptions<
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

export function getRestapisRestapiIdDocumentationPartsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restapis',
    '/restapis/{restapi_id}/documentation/parts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestapisRestapiIdDocumentationPartsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['get']>[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdDocumentationPartsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .documentation.parts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdDocumentationParts<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdDocumentationPartsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdDocumentationPartsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .documentation.parts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>) {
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
      const { data, error } = await client
        .restapis(toValue(params))
        .documentation.parts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRestapisRestapiIdDocumentationParts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRestapisRestapiIdDocumentationPartsMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>) {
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
      const { data, error } = await client
        .restapis(toValue(params))
        .documentation.parts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestapisRestapiIdDocumentationParts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestapisRestapiIdDocumentationPartsMutationOptions<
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

export function getRestapisRestapiIdDocumentationVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restapis',
    '/restapis/{restapi_id}/documentation/versions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestapisRestapiIdDocumentationVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdDocumentationVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .documentation.versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdDocumentationVersions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdDocumentationVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdDocumentationVersionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .documentation.versions.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>) {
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
        .restapis(toValue(params))
        .documentation.versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestapisRestapiIdDocumentationVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestapisRestapiIdDocumentationVersionsMutationOptions<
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

export function getDomainnamesQueryKey(options?: Parameters<typeof client.domainnames.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domainnames', '/domainnames', keyArgs] as const
}

export function getDomainnamesQueryOptions(options?: Parameters<typeof client.domainnames.get>[0]) {
  return {
    queryKey: getDomainnamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domainnames.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDomainnames<
  TData = Extract<Awaited<ReturnType<typeof client.domainnames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domainnames.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.domainnames.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.domainnames.get>>, { error: null }>['data'],
          ReturnType<typeof getDomainnamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domainnames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDomainnamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domainnames.get({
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

export function usePostDomainnames<
  TError = Exclude<Awaited<ReturnType<typeof client.domainnames.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.domainnames.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.domainnames.post>[0]
            options?: Parameters<typeof client.domainnames.post>[1]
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
  const mutationDefaults = getPostDomainnamesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRestapisRestapiIdModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/models', toValue(params), keyArgs] as const
}

export function getRestapisRestapiIdModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['models']['get']>[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdModelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestapisRestapiIdModelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .models.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>) {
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
      const { data, error } = await client.restapis(toValue(params)).models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestapisRestapiIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestapisRestapiIdModelsMutationOptions<TError, TOnMutateResult>(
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

export function getRestapisRestapiIdRequestvalidatorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/requestvalidators', toValue(params), keyArgs] as const
}

export function getRestapisRestapiIdRequestvalidatorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['get']>[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdRequestvalidatorsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .requestvalidators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdRequestvalidators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdRequestvalidatorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdRequestvalidatorsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .requestvalidators.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>) {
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
      const { data, error } = await client
        .restapis(toValue(params))
        .requestvalidators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestapisRestapiIdRequestvalidators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestapisRestapiIdRequestvalidatorsMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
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
      const { data, error } = await client
        .restapis(toValue(params))
        .resources(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestapisRestapiIdResourcesParentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestapisRestapiIdResourcesParentIdMutationOptions<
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

export function getRestapisQueryKey(options?: Parameters<typeof client.restapis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis', keyArgs] as const
}

export function getRestapisQueryOptions(options?: Parameters<typeof client.restapis.get>[0]) {
  return {
    queryKey: getRestapisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.restapis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestapis<
  TData = Extract<Awaited<ReturnType<typeof client.restapis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.restapis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.restapis.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.restapis.get>>, { error: null }>['data'],
          ReturnType<typeof getRestapisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.restapis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestapisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.restapis.get({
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

export function usePostRestapis<
  TError = Exclude<Awaited<ReturnType<typeof client.restapis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.restapis.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.restapis.post>[0]
            options?: Parameters<typeof client.restapis.post>[1]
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
  const mutationDefaults = getPostRestapisMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRestapisRestapiIdStagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['stages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/stages', toValue(params), keyArgs] as const
}

export function getRestapisRestapiIdStagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['stages']['get']>[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdStagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .stages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdStages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdStagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['stages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestapisRestapiIdStagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .stages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>) {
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
      const { data, error } = await client.restapis(toValue(params)).stages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestapisRestapiIdStages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestapisRestapiIdStagesMutationOptions<TError, TOnMutateResult>(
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

export function getUsageplansQueryKey(options?: Parameters<typeof client.usageplans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usageplans', '/usageplans', keyArgs] as const
}

export function getUsageplansQueryOptions(options?: Parameters<typeof client.usageplans.get>[0]) {
  return {
    queryKey: getUsageplansQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.usageplans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsageplans<
  TData = Extract<Awaited<ReturnType<typeof client.usageplans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usageplans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.usageplans.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.usageplans.get>>, { error: null }>['data'],
          ReturnType<typeof getUsageplansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usageplans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsageplansQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.usageplans.get({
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

export function usePostUsageplans<
  TError = Exclude<Awaited<ReturnType<typeof client.usageplans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.usageplans.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.usageplans.post>[0]
            options?: Parameters<typeof client.usageplans.post>[1]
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
  const mutationDefaults = getPostUsageplansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsageplansUsageplanIdKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  options?: Parameters<ReturnType<typeof client.usageplans>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usageplans', '/usageplans/{usageplanId}/keys', toValue(params), keyArgs] as const
}

export function getUsageplansUsageplanIdKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  options?: Parameters<ReturnType<typeof client.usageplans>['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsageplansUsageplanIdKeysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .usageplans(toValue(params))
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsageplansUsageplanIdKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsageplansUsageplanIdKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.usageplans>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsageplansUsageplanIdKeysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .usageplans(toValue(params))
          .keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>) {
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
      const { data, error } = await client.usageplans(toValue(params)).keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsageplansUsageplanIdKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsageplansUsageplanIdKeysMutationOptions<TError, TOnMutateResult>(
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

export function getVpclinksQueryKey(options?: Parameters<typeof client.vpclinks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vpclinks', '/vpclinks', keyArgs] as const
}

export function getVpclinksQueryOptions(options?: Parameters<typeof client.vpclinks.get>[0]) {
  return {
    queryKey: getVpclinksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vpclinks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVpclinks<
  TData = Extract<Awaited<ReturnType<typeof client.vpclinks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vpclinks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.vpclinks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.vpclinks.get>>, { error: null }>['data'],
          ReturnType<typeof getVpclinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vpclinks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVpclinksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vpclinks.get({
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

export function usePostVpclinks<
  TError = Exclude<Awaited<ReturnType<typeof client.vpclinks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.vpclinks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.vpclinks.post>[0]
            options?: Parameters<typeof client.vpclinks.post>[1]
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
  const mutationDefaults = getPostVpclinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApikeysApiKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apikeys>[0]>,
  options?: Parameters<ReturnType<typeof client.apikeys>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apikeys', '/apikeys/{api_Key}', toValue(params), keyArgs] as const
}

export function getApikeysApiKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apikeys>[0]>,
  options?: Parameters<ReturnType<typeof client.apikeys>['get']>[0],
) {
  return {
    queryKey: computed(() => getApikeysApiKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apikeys(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApikeysApiKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apikeys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApikeysApiKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apikeys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApikeysApiKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apikeys(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApikeysApiKeyMutationKey() {
  return ['apikeys', '/apikeys/{api_Key}', 'DELETE'] as const
}

export function getDeleteApikeysApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apikeys>[0]>) {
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
      const { data, error } = await client.apikeys(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApikeysApiKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apikeys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApikeysApiKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApikeysApiKeyMutationKey() {
  return ['apikeys', '/apikeys/{api_Key}', 'PATCH'] as const
}

export function getPatchApikeysApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apikeys>[0]>) {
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
      const { data, error } = await client.apikeys(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApikeysApiKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apikeys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApikeysApiKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRestapisRestapiIdAuthorizersAuthorizerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['authorizers']>[0]>,
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/authorizers/{authorizer_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRestapisRestapiIdAuthorizersAuthorizerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['authorizers']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdAuthorizersAuthorizerIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .authorizers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdAuthorizersAuthorizerId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['authorizers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdAuthorizersAuthorizerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdAuthorizersAuthorizerIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .authorizers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['authorizers']>[0]>,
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
      const { data, error } = await client
        .restapis(toValue(params))
        .authorizers(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestapisRestapiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['authorizers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestapisRestapiIdAuthorizersAuthorizerIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['authorizers']>[0]>,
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
        .restapis(toValue(params))
        .authorizers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['authorizers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRestapisRestapiIdAuthorizersAuthorizerIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['authorizers']>[0]>,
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
        .restapis(toValue(params))
        .authorizers(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['authorizers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRestapisRestapiIdAuthorizersAuthorizerIdMutationOptions<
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

export function getDomainnamesDomainNameBasepathmappingsBasePathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0]
  >,
) {
  return [
    'domainnames',
    '/domainnames/{domain_name}/basepathmappings/{base_path}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDomainnamesDomainNameBasepathmappingsBasePathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDomainnamesDomainNameBasepathmappingsBasePathQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domainnames(toValue(params))
        .basepathmappings(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainnamesDomainNameBasepathmappingsBasePath<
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
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainnamesDomainNameBasepathmappingsBasePathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDomainnamesDomainNameBasepathmappingsBasePathQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domainnames(toValue(params))
          .basepathmappings(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0]
  >,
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
        .domainnames(toValue(params))
        .basepathmappings(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomainnamesDomainNameBasepathmappingsBasePath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDomainnamesDomainNameBasepathmappingsBasePathMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0]
  >,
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
        .domainnames(toValue(params))
        .basepathmappings(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDomainnamesDomainNameBasepathmappingsBasePath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDomainnamesDomainNameBasepathmappingsBasePathMutationOptions<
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

export function getClientcertificatesClientcertificateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clientcertificates>[0]>,
) {
  return [
    'clientcertificates',
    '/clientcertificates/{clientcertificate_id}',
    toValue(params),
  ] as const
}

export function getClientcertificatesClientcertificateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clientcertificates>[0]>,
  options?: Parameters<ReturnType<typeof client.clientcertificates>['get']>[0],
) {
  return {
    queryKey: computed(() => getClientcertificatesClientcertificateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clientcertificates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClientcertificatesClientcertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clientcertificates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClientcertificatesClientcertificateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clientcertificates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClientcertificatesClientcertificateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clientcertificates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.clientcertificates>[0]>) {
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
      const { data, error } = await client.clientcertificates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClientcertificatesClientcertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clientcertificates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteClientcertificatesClientcertificateIdMutationOptions<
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

export function getPatchClientcertificatesClientcertificateIdMutationKey() {
  return ['clientcertificates', '/clientcertificates/{clientcertificate_id}', 'PATCH'] as const
}

export function getPatchClientcertificatesClientcertificateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.clientcertificates>[0]>) {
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
      const { data, error } = await client.clientcertificates(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchClientcertificatesClientcertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clientcertificates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchClientcertificatesClientcertificateIdMutationOptions<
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

export function getRestapisRestapiIdDeploymentsDeploymentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['deployments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restapis',
    '/restapis/{restapi_id}/deployments/{deployment_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRestapisRestapiIdDeploymentsDeploymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['deployments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getRestapisRestapiIdDeploymentsDeploymentIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .deployments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdDeploymentsDeploymentId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['deployments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdDeploymentsDeploymentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdDeploymentsDeploymentIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .deployments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['deployments']>[0]>,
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
        .restapis(toValue(params))
        .deployments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['deployments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRestapisRestapiIdDeploymentsDeploymentIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['deployments']>[0]>,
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
        .restapis(toValue(params))
        .deployments(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['deployments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRestapisRestapiIdDeploymentsDeploymentIdMutationOptions<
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

export function getRestapisRestapiIdDocumentationPartsPartIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0]
  >,
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/documentation/parts/{part_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRestapisRestapiIdDocumentationPartsPartIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdDocumentationPartsPartIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .documentation.parts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdDocumentationPartsPartId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdDocumentationPartsPartIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdDocumentationPartsPartIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .documentation.parts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0]
  >,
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
        .restapis(toValue(params))
        .documentation.parts(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdDocumentationPartsPartId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRestapisRestapiIdDocumentationPartsPartIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0]
  >,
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
        .restapis(toValue(params))
        .documentation.parts(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiIdDocumentationPartsPartId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRestapisRestapiIdDocumentationPartsPartIdMutationOptions<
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

export function getRestapisRestapiIdDocumentationVersionsDocVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0]
  >,
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/documentation/versions/{doc_version}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRestapisRestapiIdDocumentationVersionsDocVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestapisRestapiIdDocumentationVersionsDocVersionQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .documentation.versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdDocumentationVersionsDocVersion<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdDocumentationVersionsDocVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdDocumentationVersionsDocVersionQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .documentation.versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0]
  >,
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
        .restapis(toValue(params))
        .documentation.versions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdDocumentationVersionsDocVersion<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRestapisRestapiIdDocumentationVersionsDocVersionMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0]
  >,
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
        .restapis(toValue(params))
        .documentation.versions(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiIdDocumentationVersionsDocVersion<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRestapisRestapiIdDocumentationVersionsDocVersionMutationOptions<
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

export function getDomainnamesDomainNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
) {
  return ['domainnames', '/domainnames/{domain_name}', toValue(params)] as const
}

export function getDomainnamesDomainNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  options?: Parameters<ReturnType<typeof client.domainnames>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainnamesDomainNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domainnames(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainnamesDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainnamesDomainNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domainnames>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainnamesDomainNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domainnames(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>) {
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
      const { data, error } = await client.domainnames(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDomainnamesDomainNameMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDomainnamesDomainNameMutationKey() {
  return ['domainnames', '/domainnames/{domain_name}', 'PATCH'] as const
}

export function getPatchDomainnamesDomainNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>) {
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
      const { data, error } = await client.domainnames(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domainnames>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDomainnamesDomainNameMutationOptions<TError, TOnMutateResult>(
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

export function getRestapisRestapiIdGatewayresponsesResponseTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0]>,
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/gatewayresponses/{response_type}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRestapisRestapiIdGatewayresponsesResponseTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestapisRestapiIdGatewayresponsesResponseTypeQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .gatewayresponses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdGatewayresponsesResponseType<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdGatewayresponsesResponseTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdGatewayresponsesResponseTypeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .gatewayresponses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0]>,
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
        .restapis(toValue(params))
        .gatewayresponses(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRestapisRestapiIdGatewayresponsesResponseType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRestapisRestapiIdGatewayresponsesResponseTypeMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0]>,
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
        .restapis(toValue(params))
        .gatewayresponses(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdGatewayresponsesResponseType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRestapisRestapiIdGatewayresponsesResponseTypeMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0]>,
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
        .restapis(toValue(params))
        .gatewayresponses(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiIdGatewayresponsesResponseType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRestapisRestapiIdGatewayresponsesResponseTypeMutationOptions<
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

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .integration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .resources(toValue(params2))
          .methods(toValue(params3))
          .integration.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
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
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .integration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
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
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .integration.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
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
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .integration.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationMutationOptions<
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

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['responses']
    >[0]
  >,
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['responses']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['responses']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .integration.responses(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['responses']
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
                    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                  >['integration']['responses']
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
                    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                  >['integration']['responses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .resources(toValue(params2))
          .methods(toValue(params3))
          .integration.responses(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['responses']
    >[0]
  >,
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
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .integration.responses(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['responses']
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
    getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['responses']
    >[0]
  >,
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
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .integration.responses(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['responses']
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
    getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['responses']
    >[0]
  >,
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
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .integration.responses(toValue(params4))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['responses']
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
    getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeMutationOptions<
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

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdResourcesResourceIdMethodsHttpMethod<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .resources(toValue(params2))
          .methods(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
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
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRestapisRestapiIdResourcesResourceIdMethodsHttpMethod<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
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
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestapisRestapiIdResourcesResourceIdMethodsHttpMethod<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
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
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethod<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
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
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethod<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodMutationOptions<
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

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['responses']
    >[0]
  >,
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['responses']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['responses']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .responses(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['responses']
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
                    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                  >['responses']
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
                    ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
                  >['responses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .resources(toValue(params2))
          .methods(toValue(params3))
          .responses(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['responses']
    >[0]
  >,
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
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .responses(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['responses']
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
    getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['responses']
    >[0]
  >,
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
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .responses(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['responses']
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
    getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['responses']
    >[0]
  >,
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
        .restapis(toValue(params))
        .resources(toValue(params2))
        .methods(toValue(params3))
        .responses(toValue(params4))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['responses']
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
    getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeMutationOptions<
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

export function getRestapisRestapiIdModelsModelNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['models']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restapis',
    '/restapis/{restapi_id}/models/{model_name}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRestapisRestapiIdModelsModelNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['models']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdModelsModelNameQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .models(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdModelsModelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['models']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdModelsModelNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdModelsModelNameQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .models(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['models']>[0]>,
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
      const { data, error } = await client
        .restapis(toValue(params))
        .models(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdModelsModelName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['models']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRestapisRestapiIdModelsModelNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['models']>[0]>,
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
      const { data, error } = await client
        .restapis(toValue(params))
        .models(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiIdModelsModelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['models']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRestapisRestapiIdModelsModelNameMutationOptions<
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

export function getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0]>,
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/requestvalidators/{requestvalidator_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .requestvalidators(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdRequestvalidatorsRequestvalidatorId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .requestvalidators(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0]>,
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
        .restapis(toValue(params))
        .requestvalidators(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdRequestvalidatorsRequestvalidatorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteRestapisRestapiIdRequestvalidatorsRequestvalidatorIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0]>,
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
        .restapis(toValue(params))
        .requestvalidators(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiIdRequestvalidatorsRequestvalidatorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchRestapisRestapiIdRequestvalidatorsRequestvalidatorIdMutationOptions<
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

export function getRestapisRestapiIdResourcesResourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRestapisRestapiIdResourcesResourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getRestapisRestapiIdResourcesResourceIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .resources(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdResourcesResourceId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdResourcesResourceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdResourcesResourceIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .resources(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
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
      const { data, error } = await client
        .restapis(toValue(params))
        .resources(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdResourcesResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRestapisRestapiIdResourcesResourceIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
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
      const { data, error } = await client
        .restapis(toValue(params))
        .resources(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiIdResourcesResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['resources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRestapisRestapiIdResourcesResourceIdMutationOptions<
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

export function getRestapisRestapiIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
) {
  return ['restapis', '/restapis/{restapi_id}', toValue(params)] as const
}

export function getRestapisRestapiIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['get']>[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestapisRestapiIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutRestapisRestapiIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}', 'PUT'] as const
}

export function getPutRestapisRestapiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>) {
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
      const { data, error } = await client.restapis(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRestapisRestapiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRestapisRestapiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>) {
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
      const { data, error } = await client.restapis(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRestapisRestapiIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchRestapisRestapiIdMutationKey() {
  return ['restapis', '/restapis/{restapi_id}', 'PATCH'] as const
}

export function getPatchRestapisRestapiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>) {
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
      const { data, error } = await client.restapis(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRestapisRestapiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRestapisRestapiIdStagesStageNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/stages/{stage_name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRestapisRestapiIdStagesStageNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdStagesStageNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .stages(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdStagesStageName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdStagesStageNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestapisRestapiIdStagesStageNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .stages(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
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
      const { data, error } = await client
        .restapis(toValue(params))
        .stages(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdStagesStageName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRestapisRestapiIdStagesStageNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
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
      const { data, error } = await client
        .restapis(toValue(params))
        .stages(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRestapisRestapiIdStagesStageName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRestapisRestapiIdStagesStageNameMutationOptions<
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

export function getUsageplansUsageplanIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
) {
  return ['usageplans', '/usageplans/{usageplanId}', toValue(params)] as const
}

export function getUsageplansUsageplanIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  options?: Parameters<ReturnType<typeof client.usageplans>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsageplansUsageplanIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .usageplans(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsageplansUsageplanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsageplansUsageplanIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.usageplans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsageplansUsageplanIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .usageplans(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>) {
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
      const { data, error } = await client.usageplans(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsageplansUsageplanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsageplansUsageplanIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchUsageplansUsageplanIdMutationKey() {
  return ['usageplans', '/usageplans/{usageplanId}', 'PATCH'] as const
}

export function getPatchUsageplansUsageplanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>) {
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
      const { data, error } = await client.usageplans(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsageplansUsageplanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsageplansUsageplanIdMutationOptions<TError, TOnMutateResult>(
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

export function getUsageplansUsageplanIdKeysKeyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.usageplans>['keys']>[0]>,
) {
  return [
    'usageplans',
    '/usageplans/{usageplanId}/keys/{keyId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUsageplansUsageplanIdKeysKeyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.usageplans>['keys']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsageplansUsageplanIdKeysKeyIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .usageplans(toValue(params))
        .keys(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsageplansUsageplanIdKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.usageplans>['keys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsageplansUsageplanIdKeysKeyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsageplansUsageplanIdKeysKeyIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .usageplans(toValue(params))
          .keys(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.usageplans>['keys']>[0]>,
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
      const { data, error } = await client
        .usageplans(toValue(params))
        .keys(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsageplansUsageplanIdKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.usageplans>['keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsageplansUsageplanIdKeysKeyIdMutationOptions<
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

export function getVpclinksVpclinkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vpclinks>[0]>,
) {
  return ['vpclinks', '/vpclinks/{vpclink_id}', toValue(params)] as const
}

export function getVpclinksVpclinkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vpclinks>[0]>,
  options?: Parameters<ReturnType<typeof client.vpclinks>['get']>[0],
) {
  return {
    queryKey: computed(() => getVpclinksVpclinkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vpclinks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVpclinksVpclinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vpclinks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVpclinksVpclinkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vpclinks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVpclinksVpclinkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vpclinks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.vpclinks>[0]>) {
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
      const { data, error } = await client.vpclinks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVpclinksVpclinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpclinks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vpclinks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVpclinksVpclinkIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchVpclinksVpclinkIdMutationKey() {
  return ['vpclinks', '/vpclinks/{vpclink_id}', 'PATCH'] as const
}

export function getPatchVpclinksVpclinkIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpclinks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.vpclinks>[0]>) {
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
      const { data, error } = await client.vpclinks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVpclinksVpclinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpclinks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vpclinks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVpclinksVpclinkIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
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
        .restapis(toValue(params))
        .stages(toValue(params2))
        .cache.authorizers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdStagesStageNameCacheAuthorizers<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRestapisRestapiIdStagesStageNameCacheAuthorizersMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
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
        .restapis(toValue(params))
        .stages(toValue(params2))
        .cache.data.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestapisRestapiIdStagesStageNameCacheData<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRestapisRestapiIdStagesStageNameCacheDataMutationOptions<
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

export function getClientcertificatesQueryKey(
  options?: Parameters<typeof client.clientcertificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clientcertificates', '/clientcertificates', keyArgs] as const
}

export function getClientcertificatesQueryOptions(
  options?: Parameters<typeof client.clientcertificates.get>[0],
) {
  return {
    queryKey: getClientcertificatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.clientcertificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useClientcertificates<
  TData = Extract<
    Awaited<ReturnType<typeof client.clientcertificates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clientcertificates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.clientcertificates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.clientcertificates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClientcertificatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clientcertificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClientcertificatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.clientcertificates.get({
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

export function usePostClientcertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.clientcertificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClientcertificatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountQueryKey() {
  return ['account', '/account'] as const
}

export function getAccountQueryOptions(options?: Parameters<typeof client.account.get>[0]) {
  return {
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.get({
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

export function usePatchAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.patch>[0]
            options?: Parameters<typeof client.account.patch>[1]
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
  const mutationDefaults = getPatchAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRestapisRestapiIdStagesStageNameExportsExportTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restapis',
    '/restapis/{restapi_id}/stages/{stage_name}/exports/{export_type}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getRestapisRestapiIdStagesStageNameExportsExportTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestapisRestapiIdStagesStageNameExportsExportTypeQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .stages(toValue(params2))
        .exports(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdStagesStageNameExportsExportType<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRestapisRestapiIdStagesStageNameExportsExportTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdStagesStageNameExportsExportTypeQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .stages(toValue(params2))
          .exports(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestapisRestapiIdGatewayresponsesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/gatewayresponses', toValue(params), keyArgs] as const
}

export function getRestapisRestapiIdGatewayresponsesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']['get']>[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdGatewayresponsesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .gatewayresponses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdGatewayresponses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdGatewayresponsesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestapisRestapiIdGatewayresponsesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .gatewayresponses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestapisRestapiIdModelsModelNameDefaultTemplateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['models']>[0]>,
) {
  return [
    'restapis',
    '/restapis/{restapi_id}/models/{model_name}/default_template',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRestapisRestapiIdModelsModelNameDefaultTemplateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['models']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestapisRestapiIdModelsModelNameDefaultTemplateQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .models(toValue(params2))
        .default_template.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdModelsModelNameDefaultTemplate<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['models']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdModelsModelNameDefaultTemplateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdModelsModelNameDefaultTemplateQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .models(toValue(params2))
          .default_template.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestapisRestapiIdResourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/resources', toValue(params), keyArgs] as const
}

export function getRestapisRestapiIdResourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: Parameters<ReturnType<typeof client.restapis>['resources']['get']>[0],
) {
  return {
    queryKey: computed(() => getRestapisRestapiIdResourcesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .resources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdResourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.restapis>['resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestapisRestapiIdResourcesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .resources.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestapisRestapiIdStagesStageNameSdksSdkTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'restapis',
    '/restapis/{restapi_id}/stages/{stage_name}/sdks/{sdk_type}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getRestapisRestapiIdStagesStageNameSdksSdkTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestapisRestapiIdStagesStageNameSdksSdkTypeQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .restapis(toValue(params))
        .stages(toValue(params2))
        .sdks(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestapisRestapiIdStagesStageNameSdksSdkType<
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
  params: MaybeRefOrGetter<Parameters<typeof client.restapis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.restapis>['stages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestapisRestapiIdStagesStageNameSdksSdkTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestapisRestapiIdStagesStageNameSdksSdkTypeQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .restapis(toValue(params))
          .stages(toValue(params2))
          .sdks(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSdktypesSdktypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sdktypes>[0]>,
) {
  return ['sdktypes', '/sdktypes/{sdktype_id}', toValue(params)] as const
}

export function getSdktypesSdktypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sdktypes>[0]>,
  options?: Parameters<ReturnType<typeof client.sdktypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSdktypesSdktypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sdktypes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSdktypesSdktypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sdktypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSdktypesSdktypeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sdktypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSdktypesSdktypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sdktypes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSdktypesQueryKey(options?: Parameters<typeof client.sdktypes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sdktypes', '/sdktypes', keyArgs] as const
}

export function getSdktypesQueryOptions(options?: Parameters<typeof client.sdktypes.get>[0]) {
  return {
    queryKey: getSdktypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sdktypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSdktypes<
  TData = Extract<Awaited<ReturnType<typeof client.sdktypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sdktypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sdktypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sdktypes.get>>, { error: null }>['data'],
          ReturnType<typeof getSdktypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sdktypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSdktypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sdktypes.get({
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

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{resource_arn}', toValue(params), keyArgs] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resource_arn}', 'PUT'] as const
}

export function getPutTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsageplansUsageplanIdUsageStartDateEndDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  options: Parameters<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'usageplans',
    '/usageplans/{usageplanId}/usage#startDate&endDate',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUsageplansUsageplanIdUsageStartDateEndDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  options: Parameters<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getUsageplansUsageplanIdUsageStartDateEndDateQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .usageplans(toValue(params))
        ['usage#startDate&endDate'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsageplansUsageplanIdUsageStartDateEndDate<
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
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsageplansUsageplanIdUsageStartDateEndDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUsageplansUsageplanIdUsageStartDateEndDateQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .usageplans(toValue(params))
          ['usage#startDate&endDate'].get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApikeysModeImportFormat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apikeys#mode=import&format']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApikeysModeImportFormatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostRestapisModeImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['restapis#mode=import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestapisModeImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.usageplans>['keys']>[0]>,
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
        .usageplans(toValue(params))
        .keys(toValue(params2))
        .usage.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsageplansUsageplanIdKeysKeyIdUsage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.usageplans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.usageplans>['keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsageplansUsageplanIdKeysKeyIdUsageMutationOptions<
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
