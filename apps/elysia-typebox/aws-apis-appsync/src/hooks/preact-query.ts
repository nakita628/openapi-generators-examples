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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1DomainnamesDomainNameApiassociationQueryKey(
  params: Parameters<typeof client.v1.domainnames>[0],
) {
  return ['v1', '/v1/domainnames/{domainName}/apiassociation', params] as const
}

export function getV1DomainnamesDomainNameApiassociationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainnamesDomainNameApiassociationQueryKey>
  >({
    queryKey: getV1DomainnamesDomainNameApiassociationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .domainnames(params)
        .apiassociation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainnamesDomainNameApiassociationQueryKey>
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
      ...getV1DomainnamesDomainNameApiassociationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DomainnamesDomainNameApiassociation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainnamesDomainNameApiassociationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DomainnamesDomainNameApiassociationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v1.domainnames>[0]) {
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
      const { data, error } = await client.v1.domainnames(params).apiassociation.post(body, options)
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
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v1.domainnames>[0]) {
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
        .domainnames(params)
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
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']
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
>(params: Parameters<typeof client.v1.sourceApis>[0]) {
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
        .sourceApis(params)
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
  params: Parameters<typeof client.v1.sourceApis>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v1.mergedApis>[0]) {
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
        .mergedApis(params)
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  options?: {
    mutation?: Omit<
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

export function getV1ApisApiIdApiCachesQueryKey(params: Parameters<typeof client.v1.apis>[0]) {
  return ['v1', '/v1/apis/{apiId}/ApiCaches', params] as const
}

export function getV1ApisApiIdApiCachesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdApiCachesQueryKey>
  >({
    queryKey: getV1ApisApiIdApiCachesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        .ApiCaches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdApiCachesQueryKey>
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
      ...getV1ApisApiIdApiCachesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ApisApiIdApiCaches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdApiCachesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ApisApiIdApiCachesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v1.apis>[0]) {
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
      const { data, error } = await client.v1.apis(params).ApiCaches.post(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v1.apis>[0]) {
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
      const { data, error } = await client.v1.apis(params).ApiCaches.delete(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/apikeys', params, keyArgs] as const
}

export function getV1ApisApiIdApikeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdApikeysQueryKey>
  >({
    queryKey: getV1ApisApiIdApikeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        .apikeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdApikeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ApisApiIdApikeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ApisApiIdApikeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdApikeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ApisApiIdApikeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.v1.apis>[0]) {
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
      const { data, error } = await client.v1.apis(params).apikeys.post(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/datasources', params, keyArgs] as const
}

export function getV1ApisApiIdDatasourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdDatasourcesQueryKey>
  >({
    queryKey: getV1ApisApiIdDatasourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        .datasources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdDatasourcesQueryKey>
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
      ...getV1ApisApiIdDatasourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ApisApiIdDatasources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdDatasourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ApisApiIdDatasourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v1.apis>[0]) {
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
      const { data, error } = await client.v1.apis(params).datasources.post(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: Omit<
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

export function getV1DomainnamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.domainnames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domainnames.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.domainnames.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.domainnames.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainnamesQueryKey>
  >({
    queryKey: getV1DomainnamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.domainnames.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Domainnames<
  TData = Extract<Awaited<ReturnType<typeof client.v1.domainnames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domainnames.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.domainnames.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainnamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.domainnames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DomainnamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Domainnames<
  TData = Extract<Awaited<ReturnType<typeof client.v1.domainnames.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domainnames.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.domainnames.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainnamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.domainnames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DomainnamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.domainnames.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.domainnames.post>[0]
          options?: Parameters<typeof client.v1.domainnames.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/functions', params, keyArgs] as const
}

export function getV1ApisApiIdFunctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdFunctionsQueryKey>
  >({
    queryKey: getV1ApisApiIdFunctionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        .functions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdFunctionsQueryKey>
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
      ...getV1ApisApiIdFunctionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ApisApiIdFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ApisApiIdFunctionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v1.apis>[0]) {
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
      const { data, error } = await client.v1.apis(params).functions.post(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: Omit<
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

export function getV1ApisQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apis.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.apis.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.apis.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisQueryKey>
  >({
    queryKey: getV1ApisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.apis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Apis<
  TData = Extract<Awaited<ReturnType<typeof client.v1.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.apis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ApisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Apis<
  TData = Extract<Awaited<ReturnType<typeof client.v1.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.apis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ApisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.apis.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.apis.post>[0]
          options?: Parameters<typeof client.v1.apis.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/types/{typeName}/resolvers', params, params2, keyArgs] as const
}

export function getV1ApisApiIdTypesTypeNameResolversQueryOptions<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdTypesTypeNameResolversQueryKey>
  >({
    queryKey: getV1ApisApiIdTypesTypeNameResolversQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        .types(params2)
        .resolvers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdTypesTypeNameResolversQueryKey>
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
      ...getV1ApisApiIdTypesTypeNameResolversQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ApisApiIdTypesTypeNameResolvers<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdTypesTypeNameResolversQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV1ApisApiIdTypesTypeNameResolversQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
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
        .apis(params)
        .types(params2)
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.v1.apis>[0]) {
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
      const { data, error } = await client.v1.apis(params).types.post(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['apikeys']>[0],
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
      const { data, error } = await client.v1.apis(params).apikeys(params2).post(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['apikeys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['apikeys']>[0],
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
      const { data, error } = await client.v1.apis(params).apikeys(params2).delete(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['apikeys']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0],
) {
  return ['v1', '/v1/apis/{apiId}/datasources/{name}', params, params2] as const
}

export function getV1ApisApiIdDatasourcesNameQueryOptions<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdDatasourcesNameQueryKey>
  >({
    queryKey: getV1ApisApiIdDatasourcesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        .datasources(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdDatasourcesNameQueryKey>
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
      ...getV1ApisApiIdDatasourcesNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ApisApiIdDatasourcesName<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdDatasourcesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ApisApiIdDatasourcesNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0],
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
      const { data, error } = await client.v1.apis(params).datasources(params2).post(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0],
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
        .apis(params)
        .datasources(params2)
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.domainnames>[0],
) {
  return ['v1', '/v1/domainnames/{domainName}', params] as const
}

export function getV1DomainnamesDomainNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: Parameters<ReturnType<typeof client.v1.domainnames>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainnamesDomainNameQueryKey>
  >({
    queryKey: getV1DomainnamesDomainNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .domainnames(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainnamesDomainNameQueryKey>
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
      ...getV1DomainnamesDomainNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DomainnamesDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainnamesDomainNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.domainnames>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DomainnamesDomainNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v1.domainnames>[0]) {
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
      const { data, error } = await client.v1.domainnames(params).post(body, options)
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
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v1.domainnames>[0]) {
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
      const { data, error } = await client.v1.domainnames(params).delete(body, options)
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
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
) {
  return ['v1', '/v1/apis/{apiId}/functions/{functionId}', params, params2] as const
}

export function getV1ApisApiIdFunctionsFunctionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdFunctionsFunctionIdQueryKey>
  >({
    queryKey: getV1ApisApiIdFunctionsFunctionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        .functions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdFunctionsFunctionIdQueryKey>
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
      ...getV1ApisApiIdFunctionsFunctionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ApisApiIdFunctionsFunctionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdFunctionsFunctionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ApisApiIdFunctionsFunctionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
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
      const { data, error } = await client.v1.apis(params).functions(params2).post(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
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
      const { data, error } = await client.v1.apis(params).functions(params2).delete(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']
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

export function getV1ApisApiIdQueryKey(params: Parameters<typeof client.v1.apis>[0]) {
  return ['v1', '/v1/apis/{apiId}', params] as const
}

export function getV1ApisApiIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdQueryKey>
  >({
    queryKey: getV1ApisApiIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ApisApiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ApisApiIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ApisApiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ApisApiIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ApisApiIdMutationKey() {
  return ['v1', '/v1/apis/{apiId}', 'POST'] as const
}

export function getPostV1ApisApiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.apis>[0]) {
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
      const { data, error } = await client.v1.apis(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v1.apis>[0]) {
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
      const { data, error } = await client.v1.apis(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0],
) {
  return [
    'v1',
    '/v1/apis/{apiId}/types/{typeName}/resolvers/{fieldName}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1ApisApiIdTypesTypeNameResolversFieldNameQueryOptions<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdTypesTypeNameResolversFieldNameQueryKey>
  >({
    queryKey: getV1ApisApiIdTypesTypeNameResolversFieldNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        .types(params2)
        .resolvers(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdTypesTypeNameResolversFieldNameQueryKey>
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
      ...getV1ApisApiIdTypesTypeNameResolversFieldNameQueryOptions<TData, TError>(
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

export function useSuspenseV1ApisApiIdTypesTypeNameResolversFieldName<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdTypesTypeNameResolversFieldNameQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV1ApisApiIdTypesTypeNameResolversFieldNameQueryOptions<TData, TError>(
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0],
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
        .apis(params)
        .types(params2)
        .resolvers(params3)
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0],
  options?: {
    mutation?: Omit<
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
            ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['post']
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0],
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
        .apis(params)
        .types(params2)
        .resolvers(params3)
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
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
      const { data, error } = await client.v1.apis(params).types(params2).post(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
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
      const { data, error } = await client.v1.apis(params).types(params2).delete(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.v1.sourceApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>[0],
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
        .sourceApis(params)
        .mergedApiAssociations(params2)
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
  params: Parameters<typeof client.v1.sourceApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
) {
  return [
    'v1',
    '/v1/mergedApis/{mergedApiIdentifier}/sourceApiAssociations/{associationId}',
    params,
    params2,
  ] as const
}

export function getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdQueryOptions<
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdQueryKey>
  >({
    queryKey: getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .mergedApis(params)
        .sourceApiAssociations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdQueryKey
        >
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
      ...getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationId<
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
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
        .mergedApis(params)
        .sourceApiAssociations(params2)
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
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
        .mergedApis(params)
        .sourceApiAssociations(params2)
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.v1.apis>[0]) {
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
      const { data, error } = await client.v1.apis(params).FlushCache.delete(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.apis>[0],
  options: Parameters<ReturnType<typeof client.v1.apis>['schema#format']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/schema#format', params, keyArgs] as const
}

export function getV1ApisApiIdSchemaFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options: Parameters<ReturnType<typeof client.v1.apis>['schema#format']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdSchemaFormatQueryKey>
  >({
    queryKey: getV1ApisApiIdSchemaFormatQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        ['schema#format'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.apis>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdSchemaFormatQueryKey>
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
      ...getV1ApisApiIdSchemaFormatQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ApisApiIdSchemaFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdSchemaFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.apis>['schema#format']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1ApisApiIdSchemaFormatQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ApisApiIdSchemacreationQueryKey(params: Parameters<typeof client.v1.apis>[0]) {
  return ['v1', '/v1/apis/{apiId}/schemacreation', params] as const
}

export function getV1ApisApiIdSchemacreationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdSchemacreationQueryKey>
  >({
    queryKey: getV1ApisApiIdSchemacreationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        .schemacreation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdSchemacreationQueryKey>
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
      ...getV1ApisApiIdSchemacreationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ApisApiIdSchemacreation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdSchemacreationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ApisApiIdSchemacreationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v1.apis>[0]) {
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
      const { data, error } = await client.v1.apis(params).schemacreation.post(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apis/{apiId}/functions/{functionId}/resolvers',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1ApisApiIdFunctionsFunctionIdResolversQueryOptions<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdFunctionsFunctionIdResolversQueryKey>
  >({
    queryKey: getV1ApisApiIdFunctionsFunctionIdResolversQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        .functions(params2)
        .resolvers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV1ApisApiIdFunctionsFunctionIdResolversQueryKey>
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
      ...getV1ApisApiIdFunctionsFunctionIdResolversQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ApisApiIdFunctionsFunctionIdResolvers<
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
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getV1ApisApiIdFunctionsFunctionIdResolversQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV1ApisApiIdFunctionsFunctionIdResolversQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ApisApiIdSourceApiAssociationsQueryKey(
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/sourceApiAssociations', params, keyArgs] as const
}

export function getV1ApisApiIdSourceApiAssociationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdSourceApiAssociationsQueryKey>
  >({
    queryKey: getV1ApisApiIdSourceApiAssociationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        .sourceApiAssociations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdSourceApiAssociationsQueryKey>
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
      ...getV1ApisApiIdSourceApiAssociationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ApisApiIdSourceApiAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdSourceApiAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ApisApiIdSourceApiAssociationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1TagsResourceArnQueryKey(params: Parameters<typeof client.v1.tags>[0]) {
  return ['v1', '/v1/tags/{resourceArn}', params] as const
}

export function getV1TagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TagsResourceArnQueryKey>
  >({
    queryKey: getV1TagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1TagsResourceArnMutationKey() {
  return ['v1', '/v1/tags/{resourceArn}', 'POST'] as const
}

export function getPostV1TagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.tags>[0]) {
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
      const { data, error } = await client.v1.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.apis>[0],
  options: Parameters<ReturnType<typeof client.v1.apis>['types#format']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/types#format', params, keyArgs] as const
}

export function getV1ApisApiIdTypesFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options: Parameters<ReturnType<typeof client.v1.apis>['types#format']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ApisApiIdTypesFormatQueryKey>
  >({
    queryKey: getV1ApisApiIdTypesFormatQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apis(params)
        ['types#format'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.apis>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdTypesFormatQueryKey>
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
      ...getV1ApisApiIdTypesFormatQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ApisApiIdTypesFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ApisApiIdTypesFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.apis>['types#format']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1ApisApiIdTypesFormatQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatQueryKey(
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatQueryOptions<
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
    >['types#format']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatQueryKey
    >
  >({
    queryKey:
      getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .mergedApis(params)
        .sourceApiAssociations(params2)
        ['types#format'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
  options: {
    query?: Omit<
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
        ReturnType<
          typeof getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatQueryKey
        >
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
      ...getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormat<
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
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
        .mergedApis(params)
        .sourceApiAssociations(params2)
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
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v1.apis>[0]) {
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
      const { data, error } = await client.v1.apis(params).ApiCaches.update.post(body, options)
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
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
