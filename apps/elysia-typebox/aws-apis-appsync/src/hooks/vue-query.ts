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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1DomainnamesDomainNameApiassociationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>,
) {
  return ['v1', '/v1/domainnames/{domainName}/apiassociation', toValue(params)] as const
}

export function getV1DomainnamesDomainNameApiassociationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DomainnamesDomainNameApiassociationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .domainnames(toValue(params))
        .apiassociation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DomainnamesDomainNameApiassociation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DomainnamesDomainNameApiassociationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DomainnamesDomainNameApiassociationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .domainnames(toValue(params))
          .apiassociation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1DomainnamesDomainNameApiassociationMutationKey() {
  return ['v1', '/v1/domainnames/{domainName}/apiassociation', 'POST'] as const
}

export function getPostV1DomainnamesDomainNameApiassociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainnamesDomainNameApiassociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .domainnames(toValue(params))
        .apiassociation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DomainnamesDomainNameApiassociation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.domainnames>['apiassociation']['post']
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
  const mutationDefaults = getPostV1DomainnamesDomainNameApiassociationMutationOptions<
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

export function getDeleteV1DomainnamesDomainNameApiassociationMutationKey() {
  return ['v1', '/v1/domainnames/{domainName}/apiassociation', 'DELETE'] as const
}

export function getDeleteV1DomainnamesDomainNameApiassociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DomainnamesDomainNameApiassociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .domainnames(toValue(params))
        .apiassociation.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DomainnamesDomainNameApiassociation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']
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
  const mutationDefaults = getDeleteV1DomainnamesDomainNameApiassociationMutationOptions<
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

export function getPostV1SourceApisSourceApiIdentifierMergedApiAssociationsMutationKey() {
  return ['v1', '/v1/sourceApis/{sourceApiIdentifier}/mergedApiAssociations', 'POST'] as const
}

export function getPostV1SourceApisSourceApiIdentifierMergedApiAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.sourceApis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SourceApisSourceApiIdentifierMergedApiAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .sourceApis(toValue(params))
        .mergedApiAssociations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SourceApisSourceApiIdentifierMergedApiAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sourceApis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']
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
    getPostV1SourceApisSourceApiIdentifierMergedApiAssociationsMutationOptions<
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

export function getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsMutationKey() {
  return ['v1', '/v1/mergedApis/{mergedApiIdentifier}/sourceApiAssociations', 'POST'] as const
}

export function getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .mergedApis(toValue(params))
        .sourceApiAssociations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MergedApisMergedApiIdentifierSourceApiAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']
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
    getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsMutationOptions<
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

export function getV1ApisApiIdApiCachesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
) {
  return ['v1', '/v1/apis/{apiId}/ApiCaches', toValue(params)] as const
}

export function getV1ApisApiIdApiCachesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ApisApiIdApiCachesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .ApiCaches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiIdApiCaches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdApiCachesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ApisApiIdApiCachesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          .ApiCaches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ApisApiIdApiCachesMutationKey() {
  return ['v1', '/v1/apis/{apiId}/ApiCaches', 'POST'] as const
}

export function getPostV1ApisApiIdApiCachesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdApiCachesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apis(toValue(params)).ApiCaches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiIdApiCaches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>[1]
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
  const mutationDefaults = getPostV1ApisApiIdApiCachesMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1ApisApiIdApiCachesMutationKey() {
  return ['v1', '/v1/apis/{apiId}/ApiCaches', 'DELETE'] as const
}

export function getDeleteV1ApisApiIdApiCachesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ApisApiIdApiCachesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apis(toValue(params)).ApiCaches.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ApisApiIdApiCaches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>[1]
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
  const mutationDefaults = getDeleteV1ApisApiIdApiCachesMutationOptions<TError, TOnMutateResult>(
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

export function getV1ApisApiIdApikeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/apikeys', toValue(params), keyArgs] as const
}

export function getV1ApisApiIdApikeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ApisApiIdApikeysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .apikeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiIdApikeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdApikeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ApisApiIdApikeysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          .apikeys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ApisApiIdApikeysMutationKey() {
  return ['v1', '/v1/apis/{apiId}/apikeys', 'POST'] as const
}

export function getPostV1ApisApiIdApikeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdApikeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apis(toValue(params)).apikeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['post']>[1]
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
  const mutationDefaults = getPostV1ApisApiIdApikeysMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ApisApiIdDatasourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/datasources', toValue(params), keyArgs] as const
}

export function getV1ApisApiIdDatasourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ApisApiIdDatasourcesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .datasources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiIdDatasources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdDatasourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ApisApiIdDatasourcesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          .datasources.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ApisApiIdDatasourcesMutationKey() {
  return ['v1', '/v1/apis/{apiId}/datasources', 'POST'] as const
}

export function getPostV1ApisApiIdDatasourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apis>['datasources']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdDatasourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apis(toValue(params)).datasources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiIdDatasources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apis>['datasources']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['post']>[1]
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
  const mutationDefaults = getPostV1ApisApiIdDatasourcesMutationOptions<TError, TOnMutateResult>(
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

export function getV1DomainnamesQueryKey(
  options?: Parameters<typeof client.v1.domainnames.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domainnames', keyArgs] as const
}

export function getV1DomainnamesQueryOptions(
  options?: Parameters<typeof client.v1.domainnames.get>[0],
) {
  return {
    queryKey: getV1DomainnamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.domainnames.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Domainnames<
  TData = Extract<Awaited<ReturnType<typeof client.v1.domainnames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domainnames.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.domainnames.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.domainnames.get>>, { error: null }>['data'],
          ReturnType<typeof getV1DomainnamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.domainnames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DomainnamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.domainnames.get({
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

export function getPostV1DomainnamesMutationKey() {
  return ['v1', '/v1/domainnames', 'POST'] as const
}

export function getPostV1DomainnamesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domainnames.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.domainnames.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.domainnames.post>[0]
      options?: Parameters<typeof client.v1.domainnames.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainnamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domainnames.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Domainnames<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domainnames.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.domainnames.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.domainnames.post>[0]
            options?: Parameters<typeof client.v1.domainnames.post>[1]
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
  const mutationDefaults = getPostV1DomainnamesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ApisApiIdFunctionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/functions', toValue(params), keyArgs] as const
}

export function getV1ApisApiIdFunctionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ApisApiIdFunctionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .functions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiIdFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdFunctionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ApisApiIdFunctionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          .functions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ApisApiIdFunctionsMutationKey() {
  return ['v1', '/v1/apis/{apiId}/functions', 'POST'] as const
}

export function getPostV1ApisApiIdFunctionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apis>['functions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdFunctionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apis(toValue(params)).functions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiIdFunctions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apis>['functions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['post']>[1]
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
  const mutationDefaults = getPostV1ApisApiIdFunctionsMutationOptions<TError, TOnMutateResult>(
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

export function getV1ApisQueryKey(options?: Parameters<typeof client.v1.apis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis', keyArgs] as const
}

export function getV1ApisQueryOptions(options?: Parameters<typeof client.v1.apis.get>[0]) {
  return {
    queryKey: getV1ApisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.apis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Apis<
  TData = Extract<Awaited<ReturnType<typeof client.v1.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.apis.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.apis.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ApisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ApisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.apis.get({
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

export function getPostV1ApisMutationKey() {
  return ['v1', '/v1/apis', 'POST'] as const
}

export function getPostV1ApisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apis.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.apis.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.apis.post>[0]
      options?: Parameters<typeof client.v1.apis.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Apis<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.apis.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.apis.post>[0]
            options?: Parameters<typeof client.v1.apis.post>[1]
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
  const mutationDefaults = getPostV1ApisMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ApisApiIdTypesTypeNameResolversQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apis/{apiId}/types/{typeName}/resolvers',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1ApisApiIdTypesTypeNameResolversQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ApisApiIdTypesTypeNameResolversQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .types(toValue(params2))
        .resolvers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiIdTypesTypeNameResolvers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdTypesTypeNameResolversQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ApisApiIdTypesTypeNameResolversQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          .types(toValue(params2))
          .resolvers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ApisApiIdTypesTypeNameResolversMutationKey() {
  return ['v1', '/v1/apis/{apiId}/types/{typeName}/resolvers', 'POST'] as const
}

export function getPostV1ApisApiIdTypesTypeNameResolversMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdTypesTypeNameResolversMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .types(toValue(params2))
        .resolvers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiIdTypesTypeNameResolvers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']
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
  const mutationDefaults = getPostV1ApisApiIdTypesTypeNameResolversMutationOptions<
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

export function getPostV1ApisApiIdTypesMutationKey() {
  return ['v1', '/v1/apis/{apiId}/types', 'POST'] as const
}

export function getPostV1ApisApiIdTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apis>['types']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apis>['types']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apis(toValue(params)).types.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiIdTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apis>['types']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['types']['post']>[1]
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
  const mutationDefaults = getPostV1ApisApiIdTypesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ApisApiIdApikeysIdMutationKey() {
  return ['v1', '/v1/apis/{apiId}/apikeys/{id}', 'POST'] as const
}

export function getPostV1ApisApiIdApikeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['apikeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdApikeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .apikeys(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiIdApikeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['apikeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']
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
  const mutationDefaults = getPostV1ApisApiIdApikeysIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1ApisApiIdApikeysIdMutationKey() {
  return ['v1', '/v1/apis/{apiId}/apikeys/{id}', 'DELETE'] as const
}

export function getDeleteV1ApisApiIdApikeysIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['apikeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ApisApiIdApikeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .apikeys(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ApisApiIdApikeysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['apikeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']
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
  const mutationDefaults = getDeleteV1ApisApiIdApikeysIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1ApisApiIdDatasourcesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0]>,
) {
  return ['v1', '/v1/apis/{apiId}/datasources/{name}', toValue(params), toValue(params2)] as const
}

export function getV1ApisApiIdDatasourcesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ApisApiIdDatasourcesNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .datasources(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiIdDatasourcesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdDatasourcesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ApisApiIdDatasourcesNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          .datasources(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ApisApiIdDatasourcesNameMutationKey() {
  return ['v1', '/v1/apis/{apiId}/datasources/{name}', 'POST'] as const
}

export function getPostV1ApisApiIdDatasourcesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdDatasourcesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .datasources(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiIdDatasourcesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']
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
  const mutationDefaults = getPostV1ApisApiIdDatasourcesNameMutationOptions<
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

export function getDeleteV1ApisApiIdDatasourcesNameMutationKey() {
  return ['v1', '/v1/apis/{apiId}/datasources/{name}', 'DELETE'] as const
}

export function getDeleteV1ApisApiIdDatasourcesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ApisApiIdDatasourcesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .datasources(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ApisApiIdDatasourcesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']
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
  const mutationDefaults = getDeleteV1ApisApiIdDatasourcesNameMutationOptions<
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

export function getV1DomainnamesDomainNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>,
) {
  return ['v1', '/v1/domainnames/{domainName}', toValue(params)] as const
}

export function getV1DomainnamesDomainNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.domainnames>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DomainnamesDomainNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .domainnames(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DomainnamesDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DomainnamesDomainNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.domainnames>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DomainnamesDomainNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .domainnames(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1DomainnamesDomainNameMutationKey() {
  return ['v1', '/v1/domainnames/{domainName}', 'POST'] as const
}

export function getPostV1DomainnamesDomainNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.domainnames>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domainnames>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainnamesDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domainnames(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.domainnames>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domainnames>['post']>[1]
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
  const mutationDefaults = getPostV1DomainnamesDomainNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1DomainnamesDomainNameMutationKey() {
  return ['v1', '/v1/domainnames/{domainName}', 'DELETE'] as const
}

export function getDeleteV1DomainnamesDomainNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.domainnames>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domainnames>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DomainnamesDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domainnames(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domainnames>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.domainnames>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domainnames>['delete']>[1]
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
  const mutationDefaults = getDeleteV1DomainnamesDomainNameMutationOptions<TError, TOnMutateResult>(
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

export function getV1ApisApiIdFunctionsFunctionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['functions']>[0]>,
) {
  return [
    'v1',
    '/v1/apis/{apiId}/functions/{functionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ApisApiIdFunctionsFunctionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['functions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ApisApiIdFunctionsFunctionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .functions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiIdFunctionsFunctionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['functions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdFunctionsFunctionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ApisApiIdFunctionsFunctionIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          .functions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ApisApiIdFunctionsFunctionIdMutationKey() {
  return ['v1', '/v1/apis/{apiId}/functions/{functionId}', 'POST'] as const
}

export function getPostV1ApisApiIdFunctionsFunctionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['functions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdFunctionsFunctionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .functions(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiIdFunctionsFunctionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['functions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']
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
  const mutationDefaults = getPostV1ApisApiIdFunctionsFunctionIdMutationOptions<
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

export function getDeleteV1ApisApiIdFunctionsFunctionIdMutationKey() {
  return ['v1', '/v1/apis/{apiId}/functions/{functionId}', 'DELETE'] as const
}

export function getDeleteV1ApisApiIdFunctionsFunctionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['functions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ApisApiIdFunctionsFunctionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .functions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ApisApiIdFunctionsFunctionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['functions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']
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
  const mutationDefaults = getDeleteV1ApisApiIdFunctionsFunctionIdMutationOptions<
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

export function getV1ApisApiIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
) {
  return ['v1', '/v1/apis/{apiId}', toValue(params)] as const
}

export function getV1ApisApiIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apis>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ApisApiIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ApisApiIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ApisApiIdMutationKey() {
  return ['v1', '/v1/apis/{apiId}', 'POST'] as const
}

export function getPostV1ApisApiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apis>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apis>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apis(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apis>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['post']>[1]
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
  const mutationDefaults = getPostV1ApisApiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ApisApiIdMutationKey() {
  return ['v1', '/v1/apis/{apiId}', 'DELETE'] as const
}

export function getDeleteV1ApisApiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apis>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apis>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ApisApiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apis(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.apis>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ApisApiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ApisApiIdTypesTypeNameResolversFieldNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0]
  >,
) {
  return [
    'v1',
    '/v1/apis/{apiId}/types/{typeName}/resolvers/{fieldName}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1ApisApiIdTypesTypeNameResolversFieldNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ApisApiIdTypesTypeNameResolversFieldNameQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .types(toValue(params2))
        .resolvers(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiIdTypesTypeNameResolversFieldName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']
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
                  ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdTypesTypeNameResolversFieldNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ApisApiIdTypesTypeNameResolversFieldNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          .types(toValue(params2))
          .resolvers(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ApisApiIdTypesTypeNameResolversFieldNameMutationKey() {
  return ['v1', '/v1/apis/{apiId}/types/{typeName}/resolvers/{fieldName}', 'POST'] as const
}

export function getPostV1ApisApiIdTypesTypeNameResolversFieldNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdTypesTypeNameResolversFieldNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .types(toValue(params2))
        .resolvers(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiIdTypesTypeNameResolversFieldName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']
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
  const mutationDefaults = getPostV1ApisApiIdTypesTypeNameResolversFieldNameMutationOptions<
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

export function getDeleteV1ApisApiIdTypesTypeNameResolversFieldNameMutationKey() {
  return ['v1', '/v1/apis/{apiId}/types/{typeName}/resolvers/{fieldName}', 'DELETE'] as const
}

export function getDeleteV1ApisApiIdTypesTypeNameResolversFieldNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ApisApiIdTypesTypeNameResolversFieldNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .types(toValue(params2))
        .resolvers(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ApisApiIdTypesTypeNameResolversFieldName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']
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
  const mutationDefaults = getDeleteV1ApisApiIdTypesTypeNameResolversFieldNameMutationOptions<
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

export function getPostV1ApisApiIdTypesTypeNameMutationKey() {
  return ['v1', '/v1/apis/{apiId}/types/{typeName}', 'POST'] as const
}

export function getPostV1ApisApiIdTypesTypeNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdTypesTypeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .types(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiIdTypesTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>[1]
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
  const mutationDefaults = getPostV1ApisApiIdTypesTypeNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1ApisApiIdTypesTypeNameMutationKey() {
  return ['v1', '/v1/apis/{apiId}/types/{typeName}', 'DELETE'] as const
}

export function getDeleteV1ApisApiIdTypesTypeNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ApisApiIdTypesTypeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .types(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ApisApiIdTypesTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']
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
  const mutationDefaults = getDeleteV1ApisApiIdTypesTypeNameMutationOptions<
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

export function getDeleteV1SourceApisSourceApiIdentifierMergedApiAssociationsAssociationIdMutationKey() {
  return [
    'v1',
    '/v1/sourceApis/{sourceApiIdentifier}/mergedApiAssociations/{associationId}',
    'DELETE',
  ] as const
}

export function getDeleteV1SourceApisSourceApiIdentifierMergedApiAssociationsAssociationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sourceApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1SourceApisSourceApiIdentifierMergedApiAssociationsAssociationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .sourceApis(toValue(params))
        .mergedApiAssociations(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SourceApisSourceApiIdentifierMergedApiAssociationsAssociationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sourceApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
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
    getDeleteV1SourceApisSourceApiIdentifierMergedApiAssociationsAssociationIdMutationOptions<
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

export function getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0]
  >,
) {
  return [
    'v1',
    '/v1/mergedApis/{mergedApiIdentifier}/sourceApiAssociations/{associationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .mergedApis(toValue(params))
        .sourceApiAssociations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .mergedApis(toValue(params))
          .sourceApiAssociations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMutationKey() {
  return [
    'v1',
    '/v1/mergedApis/{mergedApiIdentifier}/sourceApiAssociations/{associationId}',
    'POST',
  ] as const
}

export function getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .mergedApis(toValue(params))
        .sourceApiAssociations(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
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
    getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMutationOptions<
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

export function getDeleteV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMutationKey() {
  return [
    'v1',
    '/v1/mergedApis/{mergedApiIdentifier}/sourceApiAssociations/{associationId}',
    'DELETE',
  ] as const
}

export function getDeleteV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .mergedApis(toValue(params))
        .sourceApiAssociations(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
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
    getDeleteV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMutationOptions<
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

export function getPostV1DataplaneEvaluatecodeMutationKey() {
  return ['v1', '/v1/dataplane-evaluatecode', 'POST'] as const
}

export function getPostV1DataplaneEvaluatecodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatecode']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatecode']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['dataplane-evaluatecode']['post']>[0]
      options?: Parameters<(typeof client.v1)['dataplane-evaluatecode']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DataplaneEvaluatecodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['dataplane-evaluatecode'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DataplaneEvaluatecode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatecode']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatecode']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['dataplane-evaluatecode']['post']>[0]
            options?: Parameters<(typeof client.v1)['dataplane-evaluatecode']['post']>[1]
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
  const mutationDefaults = getPostV1DataplaneEvaluatecodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DataplaneEvaluatetemplateMutationKey() {
  return ['v1', '/v1/dataplane-evaluatetemplate', 'POST'] as const
}

export function getPostV1DataplaneEvaluatetemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatetemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatetemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['dataplane-evaluatetemplate']['post']>[0]
      options?: Parameters<(typeof client.v1)['dataplane-evaluatetemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DataplaneEvaluatetemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['dataplane-evaluatetemplate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DataplaneEvaluatetemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatetemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatetemplate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['dataplane-evaluatetemplate']['post']>[0]
            options?: Parameters<(typeof client.v1)['dataplane-evaluatetemplate']['post']>[1]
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
  const mutationDefaults = getPostV1DataplaneEvaluatetemplateMutationOptions<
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

export function getDeleteV1ApisApiIdFlushCacheMutationKey() {
  return ['v1', '/v1/apis/{apiId}/FlushCache', 'DELETE'] as const
}

export function getDeleteV1ApisApiIdFlushCacheMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ApisApiIdFlushCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apis(toValue(params)).FlushCache.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ApisApiIdFlushCache<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>[1]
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
  const mutationDefaults = getDeleteV1ApisApiIdFlushCacheMutationOptions<TError, TOnMutateResult>(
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

export function getV1ApisApiIdSchemaFormatQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options: Parameters<ReturnType<typeof client.v1.apis>['schema#format']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/schema#format', toValue(params), keyArgs] as const
}

export function getV1ApisApiIdSchemaFormatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options: Parameters<ReturnType<typeof client.v1.apis>['schema#format']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ApisApiIdSchemaFormatQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        ['schema#format'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiIdSchemaFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdSchemaFormatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.apis>['schema#format']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ApisApiIdSchemaFormatQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          ['schema#format'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ApisApiIdSchemacreationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
) {
  return ['v1', '/v1/apis/{apiId}/schemacreation', toValue(params)] as const
}

export function getV1ApisApiIdSchemacreationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ApisApiIdSchemacreationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .schemacreation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiIdSchemacreation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdSchemacreationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ApisApiIdSchemacreationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          .schemacreation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ApisApiIdSchemacreationMutationKey() {
  return ['v1', '/v1/apis/{apiId}/schemacreation', 'POST'] as const
}

export function getPostV1ApisApiIdSchemacreationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdSchemacreationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .schemacreation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiIdSchemacreation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['post']>[1]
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
  const mutationDefaults = getPostV1ApisApiIdSchemacreationMutationOptions<TError, TOnMutateResult>(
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

export function getV1ApisApiIdFunctionsFunctionIdResolversQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['functions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apis/{apiId}/functions/{functionId}/resolvers',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1ApisApiIdFunctionsFunctionIdResolversQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['functions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ApisApiIdFunctionsFunctionIdResolversQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .functions(toValue(params2))
        .resolvers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiIdFunctionsFunctionIdResolvers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.apis>['functions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdFunctionsFunctionIdResolversQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ApisApiIdFunctionsFunctionIdResolversQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          .functions(toValue(params2))
          .resolvers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ApisApiIdSourceApiAssociationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/sourceApiAssociations', toValue(params), keyArgs] as const
}

export function getV1ApisApiIdSourceApiAssociationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ApisApiIdSourceApiAssociationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .sourceApiAssociations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiIdSourceApiAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdSourceApiAssociationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ApisApiIdSourceApiAssociationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          .sourceApiAssociations.get({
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

export function getV1TagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
) {
  return ['v1', '/v1/tags/{resourceArn}', toValue(params)] as const
}

export function getV1TagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TagsResourceArnMutationKey() {
  return ['v1', '/v1/tags/{resourceArn}', 'POST'] as const
}

export function getPostV1TagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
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
  const mutationDefaults = getPostV1TagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ApisApiIdTypesFormatQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options: Parameters<ReturnType<typeof client.v1.apis>['types#format']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/types#format', toValue(params), keyArgs] as const
}

export function getV1ApisApiIdTypesFormatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options: Parameters<ReturnType<typeof client.v1.apis>['types#format']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ApisApiIdTypesFormatQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        ['types#format'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ApisApiIdTypesFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ApisApiIdTypesFormatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.apis>['types#format']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ApisApiIdTypesFormatQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apis(toValue(params))
          ['types#format'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
    >['types#format']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/mergedApis/{mergedApiIdentifier}/sourceApiAssociations/{associationId}/types#format',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
    >['types#format']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .mergedApis(toValue(params))
        .sourceApiAssociations(toValue(params2))
        ['types#format'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormat<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
        >['types#format']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
        >['types#format']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
                >['types#format']['get']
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
                  ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
                >['types#format']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
      >['types#format']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .mergedApis(toValue(params))
          .sourceApiAssociations(toValue(params2))
          ['types#format'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMergeMutationKey() {
  return [
    'v1',
    '/v1/mergedApis/{mergedApiIdentifier}/sourceApiAssociations/{associationId}/merge',
    'POST',
  ] as const
}

export function getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMergeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
        >['merge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
          >['merge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
        >['merge']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
        >['merge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .mergedApis(toValue(params))
        .sourceApiAssociations(toValue(params2))
        .merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMerge<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
        >['merge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mergedApis>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
                >['merge']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
              >['merge']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
              >['merge']['post']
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
    getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMergeMutationOptions<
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

export function getPostV1ApisApiIdApiCachesUpdateMutationKey() {
  return ['v1', '/v1/apis/{apiId}/ApiCaches/update', 'POST'] as const
}

export function getPostV1ApisApiIdApiCachesUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApisApiIdApiCachesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apis(toValue(params))
        .ApiCaches.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiIdApiCachesUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']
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
  const mutationDefaults = getPostV1ApisApiIdApiCachesUpdateMutationOptions<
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
