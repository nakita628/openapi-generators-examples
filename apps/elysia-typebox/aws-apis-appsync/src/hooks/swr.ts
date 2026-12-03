import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1DomainnamesDomainNameApiassociationKey(
  params: Parameters<typeof client.v1.domainnames>[0],
) {
  return ['v1', '/v1/domainnames/{domainName}/apiassociation', params] as const
}

export function useGetV1DomainnamesDomainNameApiassociation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainnamesDomainNameApiassociationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .domainnames(params)
          .apiassociation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DomainnamesDomainNameApiassociation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainnamesDomainNameApiassociationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .domainnames(params)
          .apiassociation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DomainnamesDomainNameApiassociationKey() {
  return ['v1', '/v1/domainnames/{domainName}/apiassociation', 'POST'] as const
}

export function usePostV1DomainnamesDomainNameApiassociation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainnamesDomainNameApiassociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.domainnames>['apiassociation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .domainnames(params)
          .apiassociation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1DomainnamesDomainNameApiassociationKey() {
  return ['v1', '/v1/domainnames/{domainName}/apiassociation', 'DELETE'] as const
}

export function useDeleteV1DomainnamesDomainNameApiassociation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DomainnamesDomainNameApiassociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']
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
              ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.domainnames>['apiassociation']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .domainnames(params)
          .apiassociation.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourceApisSourceApiIdentifierMergedApiAssociationsKey() {
  return ['v1', '/v1/sourceApis/{sourceApiIdentifier}/mergedApiAssociations', 'POST'] as const
}

export function usePostV1SourceApisSourceApiIdentifierMergedApiAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sourceApis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceApisSourceApiIdentifierMergedApiAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']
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
              ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .sourceApis(params)
          .mergedApiAssociations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsKey() {
  return ['v1', '/v1/mergedApis/{mergedApiIdentifier}/sourceApiAssociations', 'POST'] as const
}

export function usePostV1MergedApisMergedApiIdentifierSourceApiAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.mergedApis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']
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
              ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .mergedApis(params)
          .sourceApiAssociations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApisApiIdApiCachesKey(params: Parameters<typeof client.v1.apis>[0]) {
  return ['v1', '/v1/apis/{apiId}/ApiCaches', params] as const
}

export function useGetV1ApisApiIdApiCaches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdApiCachesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).ApiCaches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiIdApiCaches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdApiCachesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).ApiCaches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApisApiIdApiCachesKey() {
  return ['v1', '/v1/apis/{apiId}/ApiCaches', 'POST'] as const
}

export function usePostV1ApisApiIdApiCaches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdApiCachesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apis(params).ApiCaches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ApisApiIdApiCachesKey() {
  return ['v1', '/v1/apis/{apiId}/ApiCaches', 'DELETE'] as const
}

export function useDeleteV1ApisApiIdApiCaches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ApisApiIdApiCachesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apis(params).ApiCaches.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApisApiIdApikeysKey(
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/apikeys', params, keyArgs] as const
}

export function useGetV1ApisApiIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdApikeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).apikeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdApikeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).apikeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApisApiIdApikeysKey() {
  return ['v1', '/v1/apis/{apiId}/apikeys', 'POST'] as const
}

export function usePostV1ApisApiIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdApikeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['apikeys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apis(params).apikeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApisApiIdDatasourcesKey(
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/datasources', params, keyArgs] as const
}

export function useGetV1ApisApiIdDatasources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdDatasourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).datasources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiIdDatasources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdDatasourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).datasources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApisApiIdDatasourcesKey() {
  return ['v1', '/v1/apis/{apiId}/datasources', 'POST'] as const
}

export function usePostV1ApisApiIdDatasources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['datasources']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdDatasourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['datasources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['datasources']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apis>['datasources']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['datasources']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apis(params).datasources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DomainnamesKey(options?: Parameters<typeof client.v1.domainnames.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domainnames', keyArgs] as const
}

export function useGetV1Domainnames<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domainnames.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domainnames.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.domainnames.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainnamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.domainnames.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domainnames.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Domainnames<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domainnames.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domainnames.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.domainnames.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainnamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.domainnames.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domainnames.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DomainnamesKey() {
  return ['v1', '/v1/domainnames', 'POST'] as const
}

export function usePostV1Domainnames<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domainnames.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domainnames.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.domainnames.post>[0]
      options?: Parameters<typeof client.v1.domainnames.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainnamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.domainnames.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.domainnames.post>[0]
        options?: Parameters<typeof client.v1.domainnames.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.domainnames.post>[0]
            options?: Parameters<typeof client.v1.domainnames.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domainnames.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApisApiIdFunctionsKey(
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/functions', params, keyArgs] as const
}

export function useGetV1ApisApiIdFunctions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdFunctionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiIdFunctions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdFunctionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApisApiIdFunctionsKey() {
  return ['v1', '/v1/apis/{apiId}/functions', 'POST'] as const
}

export function usePostV1ApisApiIdFunctions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['functions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdFunctionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['functions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['functions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apis>['functions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['functions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apis(params).functions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApisKey(options?: Parameters<typeof client.v1.apis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis', keyArgs] as const
}

export function useGetV1Apis<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apis.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.apis.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.apis.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.apis.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Apis<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apis.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.apis.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.apis.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.apis.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApisKey() {
  return ['v1', '/v1/apis', 'POST'] as const
}

export function usePostV1Apis<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apis.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.apis.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.apis.post>[0]
      options?: Parameters<typeof client.v1.apis.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.apis.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.apis.post>[0]
        options?: Parameters<typeof client.v1.apis.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.apis.post>[0]
            options?: Parameters<typeof client.v1.apis.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apis.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApisApiIdTypesTypeNameResolversKey(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/types/{typeName}/resolvers', params, params2, keyArgs] as const
}

export function useGetV1ApisApiIdTypesTypeNameResolvers<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdTypesTypeNameResolversKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apis(params)
          .types(params2)
          .resolvers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiIdTypesTypeNameResolvers<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdTypesTypeNameResolversKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apis(params)
          .types(params2)
          .resolvers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApisApiIdTypesTypeNameResolversKey() {
  return ['v1', '/v1/apis/{apiId}/types/{typeName}/resolvers', 'POST'] as const
}

export function usePostV1ApisApiIdTypesTypeNameResolvers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdTypesTypeNameResolversKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']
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
              ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .types(params2)
          .resolvers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApisApiIdTypesKey() {
  return ['v1', '/v1/apis/{apiId}/types', 'POST'] as const
}

export function usePostV1ApisApiIdTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['types']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['types']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['types']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['types']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apis>['types']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['types']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apis(params).types.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApisApiIdApikeysIdKey() {
  return ['v1', '/v1/apis/{apiId}/apikeys/{id}', 'POST'] as const
}

export function usePostV1ApisApiIdApikeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['apikeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdApikeysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .apikeys(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ApisApiIdApikeysIdKey() {
  return ['v1', '/v1/apis/{apiId}/apikeys/{id}', 'DELETE'] as const
}

export function useDeleteV1ApisApiIdApikeysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['apikeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ApisApiIdApikeysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['apikeys']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .apikeys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApisApiIdDatasourcesNameKey(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0],
) {
  return ['v1', '/v1/apis/{apiId}/datasources/{name}', params, params2] as const
}

export function useGetV1ApisApiIdDatasourcesName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdDatasourcesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).datasources(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiIdDatasourcesName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdDatasourcesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).datasources(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApisApiIdDatasourcesNameKey() {
  return ['v1', '/v1/apis/{apiId}/datasources/{name}', 'POST'] as const
}

export function usePostV1ApisApiIdDatasourcesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdDatasourcesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']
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
              ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .datasources(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ApisApiIdDatasourcesNameKey() {
  return ['v1', '/v1/apis/{apiId}/datasources/{name}', 'DELETE'] as const
}

export function useDeleteV1ApisApiIdDatasourcesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['datasources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ApisApiIdDatasourcesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['datasources']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .datasources(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DomainnamesDomainNameKey(
  params: Parameters<typeof client.v1.domainnames>[0],
) {
  return ['v1', '/v1/domainnames/{domainName}', params] as const
}

export function useGetV1DomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.domainnames>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainnamesDomainNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domainnames(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.domainnames>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainnamesDomainNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.domainnames(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DomainnamesDomainNameKey() {
  return ['v1', '/v1/domainnames/{domainName}', 'POST'] as const
}

export function usePostV1DomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domainnames>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domainnames>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainnamesDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domainnames>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domainnames>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.domainnames>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domainnames>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domainnames(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1DomainnamesDomainNameKey() {
  return ['v1', '/v1/domainnames/{domainName}', 'DELETE'] as const
}

export function useDeleteV1DomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domainnames>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.domainnames>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domainnames>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DomainnamesDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domainnames>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.domainnames>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domainnames>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.domainnames>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domainnames>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domainnames(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApisApiIdFunctionsFunctionIdKey(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
) {
  return ['v1', '/v1/apis/{apiId}/functions/{functionId}', params, params2] as const
}

export function useGetV1ApisApiIdFunctionsFunctionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdFunctionsFunctionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).functions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiIdFunctionsFunctionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdFunctionsFunctionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).functions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApisApiIdFunctionsFunctionIdKey() {
  return ['v1', '/v1/apis/{apiId}/functions/{functionId}', 'POST'] as const
}

export function usePostV1ApisApiIdFunctionsFunctionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdFunctionsFunctionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['functions']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .functions(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ApisApiIdFunctionsFunctionIdKey() {
  return ['v1', '/v1/apis/{apiId}/functions/{functionId}', 'DELETE'] as const
}

export function useDeleteV1ApisApiIdFunctionsFunctionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ApisApiIdFunctionsFunctionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['functions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .functions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApisApiIdKey(params: Parameters<typeof client.v1.apis>[0]) {
  return ['v1', '/v1/apis/{apiId}', params] as const
}

export function useGetV1ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ApisApiIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ApisApiIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApisApiIdKey() {
  return ['v1', '/v1/apis/{apiId}', 'POST'] as const
}

export function usePostV1ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apis>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apis(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ApisApiIdKey() {
  return ['v1', '/v1/apis/{apiId}', 'DELETE'] as const
}

export function useDeleteV1ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apis>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apis>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ApisApiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apis>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.apis>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apis(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApisApiIdTypesTypeNameResolversFieldNameKey(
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

export function useGetV1ApisApiIdTypesTypeNameResolversFieldName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdTypesTypeNameResolversFieldNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apis(params)
          .types(params2)
          .resolvers(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiIdTypesTypeNameResolversFieldName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdTypesTypeNameResolversFieldNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apis(params)
          .types(params2)
          .resolvers(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApisApiIdTypesTypeNameResolversFieldNameKey() {
  return ['v1', '/v1/apis/{apiId}/types/{typeName}/resolvers/{fieldName}', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdTypesTypeNameResolversFieldNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .types(params2)
          .resolvers(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ApisApiIdTypesTypeNameResolversFieldNameKey() {
  return ['v1', '/v1/apis/{apiId}/types/{typeName}/resolvers/{fieldName}', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ApisApiIdTypesTypeNameResolversFieldNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']>['delete']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.apis>['types']>['resolvers']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .types(params2)
          .resolvers(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApisApiIdTypesTypeNameKey() {
  return ['v1', '/v1/apis/{apiId}/types/{typeName}', 'POST'] as const
}

export function usePostV1ApisApiIdTypesTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdTypesTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .types(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ApisApiIdTypesTypeNameKey() {
  return ['v1', '/v1/apis/{apiId}/types/{typeName}', 'DELETE'] as const
}

export function useDeleteV1ApisApiIdTypesTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  params2: Parameters<ReturnType<typeof client.v1.apis>['types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ApisApiIdTypesTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apis>['types']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .types(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1SourceApisSourceApiIdentifierMergedApiAssociationsAssociationIdKey() {
  return [
    'v1',
    '/v1/sourceApis/{sourceApiIdentifier}/mergedApiAssociations/{associationId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v1.sourceApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1SourceApisSourceApiIdentifierMergedApiAssociationsAssociationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.sourceApis>['mergedApiAssociations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .sourceApis(params)
          .mergedApiAssociations(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdKey(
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

export function useGetV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .mergedApis(params)
          .sourceApiAssociations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .mergedApis(params)
          .sourceApiAssociations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdKey() {
  return [
    'v1',
    '/v1/mergedApis/{mergedApiIdentifier}/sourceApiAssociations/{associationId}',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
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
              ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .mergedApis(params)
          .sourceApiAssociations(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdKey() {
  return [
    'v1',
    '/v1/mergedApis/{mergedApiIdentifier}/sourceApiAssociations/{associationId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .mergedApis(params)
          .sourceApiAssociations(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DataplaneEvaluatecodeKey() {
  return ['v1', '/v1/dataplane-evaluatecode', 'POST'] as const
}

export function usePostV1DataplaneEvaluatecode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatecode']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatecode']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['dataplane-evaluatecode']['post']>[0]
      options?: Parameters<(typeof client.v1)['dataplane-evaluatecode']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplaneEvaluatecodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatecode']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['dataplane-evaluatecode']['post']>[0]
        options?: Parameters<(typeof client.v1)['dataplane-evaluatecode']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['dataplane-evaluatecode']['post']>[0]
            options?: Parameters<(typeof client.v1)['dataplane-evaluatecode']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['dataplane-evaluatecode'].post(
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

export function getPostV1DataplaneEvaluatetemplateKey() {
  return ['v1', '/v1/dataplane-evaluatetemplate', 'POST'] as const
}

export function usePostV1DataplaneEvaluatetemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatetemplate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatetemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['dataplane-evaluatetemplate']['post']>[0]
      options?: Parameters<(typeof client.v1)['dataplane-evaluatetemplate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplaneEvaluatetemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['dataplane-evaluatetemplate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['dataplane-evaluatetemplate']['post']>[0]
        options?: Parameters<(typeof client.v1)['dataplane-evaluatetemplate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['dataplane-evaluatetemplate']['post']>[0]
            options?: Parameters<(typeof client.v1)['dataplane-evaluatetemplate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['dataplane-evaluatetemplate'].post(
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

export function getDeleteV1ApisApiIdFlushCacheKey() {
  return ['v1', '/v1/apis/{apiId}/FlushCache', 'DELETE'] as const
}

export function useDeleteV1ApisApiIdFlushCache<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ApisApiIdFlushCacheKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['FlushCache']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .FlushCache.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApisApiIdSchemaFormatKey(
  params: Parameters<typeof client.v1.apis>[0],
  options: Parameters<ReturnType<typeof client.v1.apis>['schema#format']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/schema#format', params, keyArgs] as const
}

export function useGetV1ApisApiIdSchemaFormat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.apis>['schema#format']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdSchemaFormatKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params)['schema#format'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiIdSchemaFormat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.apis>['schema#format']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdSchemaFormatKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schema#format']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params)['schema#format'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApisApiIdSchemacreationKey(params: Parameters<typeof client.v1.apis>[0]) {
  return ['v1', '/v1/apis/{apiId}/schemacreation', params] as const
}

export function useGetV1ApisApiIdSchemacreation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdSchemacreationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).schemacreation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiIdSchemacreation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdSchemacreationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params).schemacreation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ApisApiIdSchemacreationKey() {
  return ['v1', '/v1/apis/{apiId}/schemacreation', 'POST'] as const
}

export function usePostV1ApisApiIdSchemacreation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdSchemacreationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['schemacreation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apis>['schemacreation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .schemacreation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApisApiIdFunctionsFunctionIdResolversKey(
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

export function useGetV1ApisApiIdFunctionsFunctionIdResolvers<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdFunctionsFunctionIdResolversKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apis(params)
          .functions(params2)
          .resolvers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiIdFunctionsFunctionIdResolvers<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdFunctionsFunctionIdResolversKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apis>['functions']>['resolvers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apis(params)
          .functions(params2)
          .resolvers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ApisApiIdSourceApiAssociationsKey(
  params: Parameters<typeof client.v1.apis>[0],
  options?: Parameters<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/sourceApiAssociations', params, keyArgs] as const
}

export function useGetV1ApisApiIdSourceApiAssociations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdSourceApiAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apis(params)
          .sourceApiAssociations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiIdSourceApiAssociations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdSourceApiAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['sourceApiAssociations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apis(params)
          .sourceApiAssociations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TagsResourceArnKey(params: Parameters<typeof client.v1.tags>[0]) {
  return ['v1', '/v1/tags/{resourceArn}', params] as const
}

export function useGetV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TagsResourceArnKey() {
  return ['v1', '/v1/tags/{resourceArn}', 'POST'] as const
}

export function usePostV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ApisApiIdTypesFormatKey(
  params: Parameters<typeof client.v1.apis>[0],
  options: Parameters<ReturnType<typeof client.v1.apis>['types#format']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apis/{apiId}/types#format', params, keyArgs] as const
}

export function useGetV1ApisApiIdTypesFormat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.apis>['types#format']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdTypesFormatKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params)['types#format'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ApisApiIdTypesFormat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.apis>['types#format']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ApisApiIdTypesFormatKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['types#format']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apis(params)['types#format'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatKey(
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

export function useGetV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormat<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
      >['types#format']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .mergedApis(params)
          .sourceApiAssociations(params2)
          ['types#format'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormat<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
      >['types#format']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormatKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .mergedApis(params)
          .sourceApiAssociations(params2)
          ['types#format'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMergeKey() {
  return [
    'v1',
    '/v1/mergedApis/{mergedApiIdentifier}/sourceApiAssociations/{associationId}/merge',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v1.mergedApis>[0],
  params2: Parameters<ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMergeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
              ReturnType<
                ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
              >['merge']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.mergedApis>['sourceApiAssociations']
              >['merge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .mergedApis(params)
          .sourceApiAssociations(params2)
          .merge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApisApiIdApiCachesUpdateKey() {
  return ['v1', '/v1/apis/{apiId}/ApiCaches/update', 'POST'] as const
}

export function usePostV1ApisApiIdApiCachesUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApisApiIdApiCachesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apis>['ApiCaches']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apis(params)
          .ApiCaches.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
