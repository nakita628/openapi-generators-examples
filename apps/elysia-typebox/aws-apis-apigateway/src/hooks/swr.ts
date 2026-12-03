import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetApikeysKey(options?: Parameters<typeof client.apikeys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apikeys', '/apikeys', keyArgs] as const
}

export function useGetApikeys<
  TError = Exclude<Awaited<ReturnType<typeof client.apikeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apikeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApikeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apikeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApikeys<
  TError = Exclude<Awaited<ReturnType<typeof client.apikeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apikeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApikeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apikeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApikeysKey() {
  return ['apikeys', '/apikeys', 'POST'] as const
}

export function usePostApikeys<
  TError = Exclude<Awaited<ReturnType<typeof client.apikeys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.apikeys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.apikeys.post>[0]
      options?: Parameters<typeof client.apikeys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApikeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.apikeys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.apikeys.post>[0]
        options?: Parameters<typeof client.apikeys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.apikeys.post>[0]
            options?: Parameters<typeof client.apikeys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.apikeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdAuthorizersKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/authorizers', params, keyArgs] as const
}

export function useGetRestapisRestapiIdAuthorizers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdAuthorizersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).authorizers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdAuthorizers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdAuthorizersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).authorizers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestapisRestapiIdAuthorizersKey() {
  return ['restapis', '/restapis/{restapi_id}/authorizers', 'POST'] as const
}

export function usePostRestapisRestapiIdAuthorizers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['authorizers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestapisRestapiIdAuthorizersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['authorizers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['authorizers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.restapis>['authorizers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['authorizers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .authorizers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainnamesDomainNameBasepathmappingsKey(
  params: Parameters<typeof client.domainnames>[0],
  options?: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domainnames', '/domainnames/{domain_name}/basepathmappings', params, keyArgs] as const
}

export function useGetDomainnamesDomainNameBasepathmappings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainnamesDomainNameBasepathmappingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domainnames(params).basepathmappings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainnamesDomainNameBasepathmappings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainnamesDomainNameBasepathmappingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domainnames(params).basepathmappings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDomainnamesDomainNameBasepathmappingsKey() {
  return ['domainnames', '/domainnames/{domain_name}/basepathmappings', 'POST'] as const
}

export function usePostDomainnamesDomainNameBasepathmappings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainnamesDomainNameBasepathmappingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.domainnames>['basepathmappings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domainnames(params)
          .basepathmappings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdDeploymentsKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/deployments', params, keyArgs] as const
}

export function useGetRestapisRestapiIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestapisRestapiIdDeploymentsKey() {
  return ['restapis', '/restapis/{restapi_id}/deployments', 'POST'] as const
}

export function usePostRestapisRestapiIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['deployments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['deployments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestapisRestapiIdDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['deployments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['deployments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['deployments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.restapis>['deployments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['deployments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdDocumentationPartsKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/documentation/parts', params, keyArgs] as const
}

export function useGetRestapisRestapiIdDocumentationParts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdDocumentationPartsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).documentation.parts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdDocumentationParts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdDocumentationPartsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).documentation.parts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestapisRestapiIdDocumentationPartsKey() {
  return ['restapis', '/restapis/{restapi_id}/documentation/parts', 'PUT'] as const
}

export function usePutRestapisRestapiIdDocumentationParts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRestapisRestapiIdDocumentationPartsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.restapis>['documentation']['parts']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .documentation.parts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestapisRestapiIdDocumentationPartsKey() {
  return ['restapis', '/restapis/{restapi_id}/documentation/parts', 'POST'] as const
}

export function usePostRestapisRestapiIdDocumentationParts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.restapis>['documentation']['parts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestapisRestapiIdDocumentationPartsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.restapis>['documentation']['parts']['post']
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
              ReturnType<typeof client.restapis>['documentation']['parts']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.restapis>['documentation']['parts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .documentation.parts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdDocumentationVersionsKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/documentation/versions', params, keyArgs] as const
}

export function useGetRestapisRestapiIdDocumentationVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdDocumentationVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .documentation.versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdDocumentationVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdDocumentationVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .documentation.versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestapisRestapiIdDocumentationVersionsKey() {
  return ['restapis', '/restapis/{restapi_id}/documentation/versions', 'POST'] as const
}

export function usePostRestapisRestapiIdDocumentationVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.restapis>['documentation']['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestapisRestapiIdDocumentationVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.restapis>['documentation']['versions']['post']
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
              ReturnType<typeof client.restapis>['documentation']['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.restapis>['documentation']['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .documentation.versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainnamesKey(options?: Parameters<typeof client.domainnames.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domainnames', '/domainnames', keyArgs] as const
}

export function useGetDomainnames<
  TError = Exclude<Awaited<ReturnType<typeof client.domainnames.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.domainnames.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.domainnames.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainnamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.domainnames.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domainnames.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainnames<
  TError = Exclude<Awaited<ReturnType<typeof client.domainnames.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.domainnames.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.domainnames.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainnamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.domainnames.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domainnames.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDomainnamesKey() {
  return ['domainnames', '/domainnames', 'POST'] as const
}

export function usePostDomainnames<
  TError = Exclude<Awaited<ReturnType<typeof client.domainnames.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.domainnames.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.domainnames.post>[0]
      options?: Parameters<typeof client.domainnames.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainnamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.domainnames.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.domainnames.post>[0]
        options?: Parameters<typeof client.domainnames.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.domainnames.post>[0]
            options?: Parameters<typeof client.domainnames.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.domainnames.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdModelsKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/models', params, keyArgs] as const
}

export function useGetRestapisRestapiIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestapisRestapiIdModelsKey() {
  return ['restapis', '/restapis/{restapi_id}/models', 'POST'] as const
}

export function usePostRestapisRestapiIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['models']['post']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['models']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestapisRestapiIdModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['models']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['models']['post']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['models']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.restapis>['models']['post']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['models']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.restapis(params).models.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdRequestvalidatorsKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/requestvalidators', params, keyArgs] as const
}

export function useGetRestapisRestapiIdRequestvalidators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdRequestvalidatorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).requestvalidators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdRequestvalidators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdRequestvalidatorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).requestvalidators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestapisRestapiIdRequestvalidatorsKey() {
  return ['restapis', '/restapis/{restapi_id}/requestvalidators', 'POST'] as const
}

export function usePostRestapisRestapiIdRequestvalidators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['post']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestapisRestapiIdRequestvalidatorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['post']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['post']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['requestvalidators']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .requestvalidators.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestapisRestapiIdResourcesParentIdKey() {
  return ['restapis', '/restapis/{restapi_id}/resources/{parent_id}', 'POST'] as const
}

export function usePostRestapisRestapiIdResourcesParentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestapisRestapiIdResourcesParentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisKey(options?: Parameters<typeof client.restapis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis', keyArgs] as const
}

export function useGetRestapis<
  TError = Exclude<Awaited<ReturnType<typeof client.restapis.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.restapis.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.restapis.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.restapis.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapis<
  TError = Exclude<Awaited<ReturnType<typeof client.restapis.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.restapis.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.restapis.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.restapis.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestapisKey() {
  return ['restapis', '/restapis', 'POST'] as const
}

export function usePostRestapis<
  TError = Exclude<Awaited<ReturnType<typeof client.restapis.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.restapis.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.restapis.post>[0]
      options?: Parameters<typeof client.restapis.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestapisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.restapis.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.restapis.post>[0]
        options?: Parameters<typeof client.restapis.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.restapis.post>[0]
            options?: Parameters<typeof client.restapis.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.restapis.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdStagesKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['stages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/stages', params, keyArgs] as const
}

export function useGetRestapisRestapiIdStages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['stages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdStagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).stages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdStages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['stages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdStagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).stages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestapisRestapiIdStagesKey() {
  return ['restapis', '/restapis/{restapi_id}/stages', 'POST'] as const
}

export function usePostRestapisRestapiIdStages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['stages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['stages']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestapisRestapiIdStagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['stages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['stages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['stages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.restapis>['stages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['stages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.restapis(params).stages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsageplansKey(options?: Parameters<typeof client.usageplans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usageplans', '/usageplans', keyArgs] as const
}

export function useGetUsageplans<
  TError = Exclude<Awaited<ReturnType<typeof client.usageplans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.usageplans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.usageplans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageplansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.usageplans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.usageplans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsageplans<
  TError = Exclude<Awaited<ReturnType<typeof client.usageplans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.usageplans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.usageplans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageplansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.usageplans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.usageplans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsageplansKey() {
  return ['usageplans', '/usageplans', 'POST'] as const
}

export function usePostUsageplans<
  TError = Exclude<Awaited<ReturnType<typeof client.usageplans.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.usageplans.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.usageplans.post>[0]
      options?: Parameters<typeof client.usageplans.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsageplansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.usageplans.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.usageplans.post>[0]
        options?: Parameters<typeof client.usageplans.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.usageplans.post>[0]
            options?: Parameters<typeof client.usageplans.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.usageplans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsageplansUsageplanIdKeysKey(
  params: Parameters<typeof client.usageplans>[0],
  options?: Parameters<ReturnType<typeof client.usageplans>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usageplans', '/usageplans/{usageplanId}/keys', params, keyArgs] as const
}

export function useGetUsageplansUsageplanIdKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.usageplans>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageplansUsageplanIdKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.usageplans(params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsageplansUsageplanIdKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.usageplans>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageplansUsageplanIdKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.usageplans(params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsageplansUsageplanIdKeysKey() {
  return ['usageplans', '/usageplans/{usageplanId}/keys', 'POST'] as const
}

export function usePostUsageplansUsageplanIdKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.usageplans>['keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.usageplans>['keys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsageplansUsageplanIdKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.usageplans>['keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.usageplans>['keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.usageplans>['keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.usageplans>['keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.usageplans(params).keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVpclinksKey(options?: Parameters<typeof client.vpclinks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vpclinks', '/vpclinks', keyArgs] as const
}

export function useGetVpclinks<
  TError = Exclude<Awaited<ReturnType<typeof client.vpclinks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vpclinks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.vpclinks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpclinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.vpclinks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpclinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVpclinks<
  TError = Exclude<Awaited<ReturnType<typeof client.vpclinks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vpclinks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.vpclinks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpclinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.vpclinks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpclinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVpclinksKey() {
  return ['vpclinks', '/vpclinks', 'POST'] as const
}

export function usePostVpclinks<
  TError = Exclude<Awaited<ReturnType<typeof client.vpclinks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.vpclinks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.vpclinks.post>[0]
      options?: Parameters<typeof client.vpclinks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVpclinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.vpclinks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.vpclinks.post>[0]
        options?: Parameters<typeof client.vpclinks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.vpclinks.post>[0]
            options?: Parameters<typeof client.vpclinks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.vpclinks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApikeysApiKeyKey(
  params: Parameters<typeof client.apikeys>[0],
  options?: Parameters<ReturnType<typeof client.apikeys>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apikeys', '/apikeys/{api_Key}', params, keyArgs] as const
}

export function useGetApikeysApiKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apikeys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apikeys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApikeysApiKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apikeys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApikeysApiKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apikeys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apikeys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApikeysApiKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apikeys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApikeysApiKeyKey() {
  return ['apikeys', '/apikeys/{api_Key}', 'DELETE'] as const
}

export function useDeleteApikeysApiKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.apikeys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apikeys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.apikeys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.apikeys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApikeysApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apikeys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.apikeys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.apikeys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.apikeys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.apikeys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.apikeys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApikeysApiKeyKey() {
  return ['apikeys', '/apikeys/{api_Key}', 'PATCH'] as const
}

export function usePatchApikeysApiKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.apikeys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apikeys>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apikeys>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.apikeys>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApikeysApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apikeys>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apikeys>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.apikeys>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.apikeys>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.apikeys>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.apikeys(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdAuthorizersAuthorizerIdKey(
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

export function useGetRestapisRestapiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdAuthorizersAuthorizerIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .authorizers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdAuthorizersAuthorizerIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .authorizers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestapisRestapiIdAuthorizersAuthorizerIdKey() {
  return ['restapis', '/restapis/{restapi_id}/authorizers/{authorizer_id}', 'POST'] as const
}

export function usePostRestapisRestapiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestapisRestapiIdAuthorizersAuthorizerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']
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
              ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['authorizers']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .authorizers(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdAuthorizersAuthorizerIdKey() {
  return ['restapis', '/restapis/{restapi_id}/authorizers/{authorizer_id}', 'DELETE'] as const
}

export function useDeleteRestapisRestapiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestapisRestapiIdAuthorizersAuthorizerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']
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
              ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['authorizers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .authorizers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdAuthorizersAuthorizerIdKey() {
  return ['restapis', '/restapis/{restapi_id}/authorizers/{authorizer_id}', 'PATCH'] as const
}

export function usePatchRestapisRestapiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['authorizers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRestapisRestapiIdAuthorizersAuthorizerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']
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
              ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['authorizers']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .authorizers(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainnamesDomainNameBasepathmappingsBasePathKey(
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

export function useGetDomainnamesDomainNameBasepathmappingsBasePath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainnamesDomainNameBasepathmappingsBasePathKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .domainnames(params)
          .basepathmappings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainnamesDomainNameBasepathmappingsBasePath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainnamesDomainNameBasepathmappingsBasePathKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .domainnames(params)
          .basepathmappings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDomainnamesDomainNameBasepathmappingsBasePathKey() {
  return [
    'domainnames',
    '/domainnames/{domain_name}/basepathmappings/{base_path}',
    'DELETE',
  ] as const
}

export function useDeleteDomainnamesDomainNameBasepathmappingsBasePath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDomainnamesDomainNameBasepathmappingsBasePathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']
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
              ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domainnames(params)
          .basepathmappings(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDomainnamesDomainNameBasepathmappingsBasePathKey() {
  return [
    'domainnames',
    '/domainnames/{domain_name}/basepathmappings/{base_path}',
    'PATCH',
  ] as const
}

export function usePatchDomainnamesDomainNameBasepathmappingsBasePath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.domainnames>['basepathmappings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDomainnamesDomainNameBasepathmappingsBasePathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']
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
              ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.domainnames>['basepathmappings']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domainnames(params)
          .basepathmappings(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClientcertificatesClientcertificateIdKey(
  params: Parameters<typeof client.clientcertificates>[0],
) {
  return ['clientcertificates', '/clientcertificates/{clientcertificate_id}', params] as const
}

export function useGetClientcertificatesClientcertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clientcertificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clientcertificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientcertificatesClientcertificateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clientcertificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClientcertificatesClientcertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clientcertificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clientcertificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientcertificatesClientcertificateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clientcertificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteClientcertificatesClientcertificateIdKey() {
  return ['clientcertificates', '/clientcertificates/{clientcertificate_id}', 'DELETE'] as const
}

export function useDeleteClientcertificatesClientcertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clientcertificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.clientcertificates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.clientcertificates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteClientcertificatesClientcertificateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.clientcertificates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.clientcertificates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.clientcertificates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.clientcertificates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clientcertificates(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchClientcertificatesClientcertificateIdKey() {
  return ['clientcertificates', '/clientcertificates/{clientcertificate_id}', 'PATCH'] as const
}

export function usePatchClientcertificatesClientcertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clientcertificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clientcertificates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.clientcertificates>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchClientcertificatesClientcertificateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clientcertificates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clientcertificates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.clientcertificates>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.clientcertificates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.clientcertificates>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.clientcertificates(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdDeploymentsDeploymentIdKey(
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

export function useGetRestapisRestapiIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdDeploymentsDeploymentIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .deployments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdDeploymentsDeploymentIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .deployments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdDeploymentsDeploymentIdKey() {
  return ['restapis', '/restapis/{restapi_id}/deployments/{deployment_id}', 'DELETE'] as const
}

export function useDeleteRestapisRestapiIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestapisRestapiIdDeploymentsDeploymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']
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
              ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['deployments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .deployments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdDeploymentsDeploymentIdKey() {
  return ['restapis', '/restapis/{restapi_id}/deployments/{deployment_id}', 'PATCH'] as const
}

export function usePatchRestapisRestapiIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRestapisRestapiIdDeploymentsDeploymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']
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
              ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['deployments']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .deployments(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdDocumentationPartsPartIdKey(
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

export function useGetRestapisRestapiIdDocumentationPartsPartId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdDocumentationPartsPartIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .documentation.parts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdDocumentationPartsPartId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdDocumentationPartsPartIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .documentation.parts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdDocumentationPartsPartIdKey() {
  return ['restapis', '/restapis/{restapi_id}/documentation/parts/{part_id}', 'DELETE'] as const
}

export function useDeleteRestapisRestapiIdDocumentationPartsPartId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestapisRestapiIdDocumentationPartsPartIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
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
              ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .documentation.parts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdDocumentationPartsPartIdKey() {
  return ['restapis', '/restapis/{restapi_id}/documentation/parts/{part_id}', 'PATCH'] as const
}

export function usePatchRestapisRestapiIdDocumentationPartsPartId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['parts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRestapisRestapiIdDocumentationPartsPartIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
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
              ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['parts']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .documentation.parts(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdDocumentationVersionsDocVersionKey(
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

export function useGetRestapisRestapiIdDocumentationVersionsDocVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdDocumentationVersionsDocVersionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .documentation.versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdDocumentationVersionsDocVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdDocumentationVersionsDocVersionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .documentation.versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdDocumentationVersionsDocVersionKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/documentation/versions/{doc_version}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestapisRestapiIdDocumentationVersionsDocVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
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
              ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .documentation.versions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdDocumentationVersionsDocVersionKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/documentation/versions/{doc_version}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['documentation']['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRestapisRestapiIdDocumentationVersionsDocVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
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
              ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['documentation']['versions']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .documentation.versions(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainnamesDomainNameKey(params: Parameters<typeof client.domainnames>[0]) {
  return ['domainnames', '/domainnames/{domain_name}', params] as const
}

export function useGetDomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domainnames>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainnamesDomainNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domainnames(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domainnames>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainnamesDomainNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domainnames(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDomainnamesDomainNameKey() {
  return ['domainnames', '/domainnames/{domain_name}', 'DELETE'] as const
}

export function useDeleteDomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.domainnames>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.domainnames>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDomainnamesDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.domainnames>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.domainnames>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.domainnames>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.domainnames>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domainnames(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDomainnamesDomainNameKey() {
  return ['domainnames', '/domainnames/{domain_name}', 'PATCH'] as const
}

export function usePatchDomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainnames>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainnames>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domainnames>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.domainnames>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDomainnamesDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainnames>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domainnames>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.domainnames>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domainnames>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.domainnames>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domainnames(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdGatewayresponsesResponseTypeKey(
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

export function useGetRestapisRestapiIdGatewayresponsesResponseType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdGatewayresponsesResponseTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .gatewayresponses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdGatewayresponsesResponseType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdGatewayresponsesResponseTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .gatewayresponses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestapisRestapiIdGatewayresponsesResponseTypeKey() {
  return ['restapis', '/restapis/{restapi_id}/gatewayresponses/{response_type}', 'PUT'] as const
}

export function usePutRestapisRestapiIdGatewayresponsesResponseType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRestapisRestapiIdGatewayresponsesResponseTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']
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
              ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .gatewayresponses(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdGatewayresponsesResponseTypeKey() {
  return ['restapis', '/restapis/{restapi_id}/gatewayresponses/{response_type}', 'DELETE'] as const
}

export function useDeleteRestapisRestapiIdGatewayresponsesResponseType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestapisRestapiIdGatewayresponsesResponseTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']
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
              ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .gatewayresponses(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdGatewayresponsesResponseTypeKey() {
  return ['restapis', '/restapis/{restapi_id}/gatewayresponses/{response_type}', 'PATCH'] as const
}

export function usePatchRestapisRestapiIdGatewayresponsesResponseType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRestapisRestapiIdGatewayresponsesResponseTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']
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
              ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .gatewayresponses(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationKey(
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

export function useGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
            >['integration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .integration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
      >['integration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
            >['integration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .integration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .integration.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .integration.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .integration.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeKey(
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

export function useGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['responses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['responses']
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
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .integration.responses(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['integration']['responses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['integration']['responses']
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
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .integration.responses(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['responses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .integration.responses(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['responses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .integration.responses(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
    >['integration']['responses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .integration.responses(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodKey(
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

export function useGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethod<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethod<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['put']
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
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestapisRestapiIdResourcesResourceIdMethodsHttpMethodKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestapisRestapiIdResourcesResourceIdMethodsHttpMethodKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['post']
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
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeKey(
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

export function useGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['responses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['responses']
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
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .responses(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
        >['responses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']
              >['responses']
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
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .responses(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['responses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .responses(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['responses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .responses(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['methods']>['responses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .methods(params3)
          .responses(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdModelsModelNameKey(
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

export function useGetRestapisRestapiIdModelsModelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdModelsModelNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).models(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdModelsModelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdModelsModelNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).models(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdModelsModelNameKey() {
  return ['restapis', '/restapis/{restapi_id}/models/{model_name}', 'DELETE'] as const
}

export function useDeleteRestapisRestapiIdModelsModelName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['models']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestapisRestapiIdModelsModelNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['models']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .models(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdModelsModelNameKey() {
  return ['restapis', '/restapis/{restapi_id}/models/{model_name}', 'PATCH'] as const
}

export function usePatchRestapisRestapiIdModelsModelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['models']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRestapisRestapiIdModelsModelNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.restapis>['models']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['models']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .models(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdRequestvalidatorsRequestvalidatorIdKey(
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

export function useGetRestapisRestapiIdRequestvalidatorsRequestvalidatorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdRequestvalidatorsRequestvalidatorIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .requestvalidators(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdRequestvalidatorsRequestvalidatorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdRequestvalidatorsRequestvalidatorIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .requestvalidators(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdRequestvalidatorsRequestvalidatorIdKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/requestvalidators/{requestvalidator_id}',
    'DELETE',
  ] as const
}

export function useDeleteRestapisRestapiIdRequestvalidatorsRequestvalidatorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestapisRestapiIdRequestvalidatorsRequestvalidatorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']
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
              ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .requestvalidators(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdRequestvalidatorsRequestvalidatorIdKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/requestvalidators/{requestvalidator_id}',
    'PATCH',
  ] as const
}

export function usePatchRestapisRestapiIdRequestvalidatorsRequestvalidatorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['requestvalidators']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRestapisRestapiIdRequestvalidatorsRequestvalidatorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']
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
              ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['requestvalidators']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .requestvalidators(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdResourcesResourceIdKey(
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

export function useGetRestapisRestapiIdResourcesResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdResourcesResourceIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).resources(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdResourcesResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdResourcesResourceIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).resources(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdResourcesResourceIdKey() {
  return ['restapis', '/restapis/{restapi_id}/resources/{resource_id}', 'DELETE'] as const
}

export function useDeleteRestapisRestapiIdResourcesResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestapisRestapiIdResourcesResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']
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
              ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdResourcesResourceIdKey() {
  return ['restapis', '/restapis/{restapi_id}/resources/{resource_id}', 'PATCH'] as const
}

export function usePatchRestapisRestapiIdResourcesResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['resources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRestapisRestapiIdResourcesResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']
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
              ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['resources']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .resources(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdKey(params: Parameters<typeof client.restapis>[0]) {
  return ['restapis', '/restapis/{restapi_id}', params] as const
}

export function useGetRestapisRestapiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestapisRestapiIdKey() {
  return ['restapis', '/restapis/{restapi_id}', 'PUT'] as const
}

export function usePutRestapisRestapiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['put']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRestapisRestapiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['put']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.restapis>['put']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.restapis(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdKey() {
  return ['restapis', '/restapis/{restapi_id}', 'DELETE'] as const
}

export function useDeleteRestapisRestapiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.restapis>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestapisRestapiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.restapis>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.restapis>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.restapis(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdKey() {
  return ['restapis', '/restapis/{restapi_id}', 'PATCH'] as const
}

export function usePatchRestapisRestapiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.restapis>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRestapisRestapiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restapis>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.restapis>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.restapis>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.restapis>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.restapis(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdStagesStageNameKey(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
) {
  return ['restapis', '/restapis/{restapi_id}/stages/{stage_name}', params, params2] as const
}

export function useGetRestapisRestapiIdStagesStageName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdStagesStageNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).stages(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdStagesStageName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdStagesStageNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).stages(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdStagesStageNameKey() {
  return ['restapis', '/restapis/{restapi_id}/stages/{stage_name}', 'DELETE'] as const
}

export function useDeleteRestapisRestapiIdStagesStageName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestapisRestapiIdStagesStageNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['stages']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .stages(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRestapisRestapiIdStagesStageNameKey() {
  return ['restapis', '/restapis/{restapi_id}/stages/{stage_name}', 'PATCH'] as const
}

export function usePatchRestapisRestapiIdStagesStageName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRestapisRestapiIdStagesStageNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['stages']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .stages(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsageplansUsageplanIdKey(params: Parameters<typeof client.usageplans>[0]) {
  return ['usageplans', '/usageplans/{usageplanId}', params] as const
}

export function useGetUsageplansUsageplanId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.usageplans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.usageplans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageplansUsageplanIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.usageplans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsageplansUsageplanId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.usageplans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.usageplans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageplansUsageplanIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.usageplans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsageplansUsageplanIdKey() {
  return ['usageplans', '/usageplans/{usageplanId}', 'DELETE'] as const
}

export function useDeleteUsageplansUsageplanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.usageplans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.usageplans>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsageplansUsageplanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.usageplans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.usageplans>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.usageplans>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.usageplans>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.usageplans(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsageplansUsageplanIdKey() {
  return ['usageplans', '/usageplans/{usageplanId}', 'PATCH'] as const
}

export function usePatchUsageplansUsageplanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usageplans>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.usageplans>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.usageplans>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsageplansUsageplanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.usageplans>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.usageplans>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.usageplans>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.usageplans>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.usageplans(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsageplansUsageplanIdKeysKeyIdKey(
  params: Parameters<typeof client.usageplans>[0],
  params2: Parameters<ReturnType<typeof client.usageplans>['keys']>[0],
) {
  return ['usageplans', '/usageplans/{usageplanId}/keys/{keyId}', params, params2] as const
}

export function useGetUsageplansUsageplanIdKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  params2: Parameters<ReturnType<typeof client.usageplans>['keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageplansUsageplanIdKeysKeyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.usageplans(params).keys(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsageplansUsageplanIdKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  params2: Parameters<ReturnType<typeof client.usageplans>['keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageplansUsageplanIdKeysKeyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.usageplans(params).keys(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsageplansUsageplanIdKeysKeyIdKey() {
  return ['usageplans', '/usageplans/{usageplanId}/keys/{keyId}', 'DELETE'] as const
}

export function useDeleteUsageplansUsageplanIdKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  params2: Parameters<ReturnType<typeof client.usageplans>['keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsageplansUsageplanIdKeysKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.usageplans>['keys']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .usageplans(params)
          .keys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVpclinksVpclinkIdKey(params: Parameters<typeof client.vpclinks>[0]) {
  return ['vpclinks', '/vpclinks/{vpclink_id}', params] as const
}

export function useGetVpclinksVpclinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vpclinks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vpclinks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpclinksVpclinkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpclinks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVpclinksVpclinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vpclinks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vpclinks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpclinksVpclinkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpclinks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vpclinks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteVpclinksVpclinkIdKey() {
  return ['vpclinks', '/vpclinks/{vpclink_id}', 'DELETE'] as const
}

export function useDeleteVpclinksVpclinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vpclinks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vpclinks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpclinks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.vpclinks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.vpclinks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVpclinksVpclinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpclinks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.vpclinks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.vpclinks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.vpclinks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.vpclinks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.vpclinks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchVpclinksVpclinkIdKey() {
  return ['vpclinks', '/vpclinks/{vpclink_id}', 'PATCH'] as const
}

export function usePatchVpclinksVpclinkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vpclinks>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.vpclinks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpclinks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.vpclinks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.vpclinks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchVpclinksVpclinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vpclinks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.vpclinks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.vpclinks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.vpclinks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.vpclinks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.vpclinks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdStagesStageNameCacheAuthorizersKey() {
  return [
    'restapis',
    '/restapis/{restapi_id}/stages/{stage_name}/cache/authorizers',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['authorizers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['authorizers']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestapisRestapiIdStagesStageNameCacheAuthorizersKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['authorizers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['authorizers']['delete']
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
                ReturnType<typeof client.restapis>['stages']
              >['cache']['authorizers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.restapis>['stages']
              >['cache']['authorizers']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .stages(params2)
          .cache.authorizers.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestapisRestapiIdStagesStageNameCacheDataKey() {
  return ['restapis', '/restapis/{restapi_id}/stages/{stage_name}/cache/data', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.restapis>[0],
  params2: Parameters<ReturnType<typeof client.restapis>['stages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestapisRestapiIdStagesStageNameCacheDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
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
              ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.restapis>['stages']>['cache']['data']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .restapis(params)
          .stages(params2)
          .cache.data.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClientcertificatesKey(
  options?: Parameters<typeof client.clientcertificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clientcertificates', '/clientcertificates', keyArgs] as const
}

export function useGetClientcertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.clientcertificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.clientcertificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.clientcertificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientcertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.clientcertificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clientcertificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClientcertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.clientcertificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.clientcertificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.clientcertificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientcertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.clientcertificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clientcertificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClientcertificatesKey() {
  return ['clientcertificates', '/clientcertificates', 'POST'] as const
}

export function usePostClientcertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.clientcertificates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.clientcertificates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.clientcertificates.post>[0]
      options?: Parameters<typeof client.clientcertificates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClientcertificatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.clientcertificates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.clientcertificates.post>[0]
        options?: Parameters<typeof client.clientcertificates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.clientcertificates.post>[0]
            options?: Parameters<typeof client.clientcertificates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.clientcertificates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountKey() {
  return ['account', '/account'] as const
}

export function useGetAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAccountKey() {
  return ['account', '/account', 'PATCH'] as const
}

export function usePatchAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.patch>[0]
      options?: Parameters<typeof client.account.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.patch>[0]
        options?: Parameters<typeof client.account.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.patch>[0]
            options?: Parameters<typeof client.account.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestapisRestapiIdStagesStageNameExportsExportTypeKey(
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

export function useGetRestapisRestapiIdStagesStageNameExportsExportType<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdStagesStageNameExportsExportTypeKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .stages(params2)
          .exports(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdStagesStageNameExportsExportType<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdStagesStageNameExportsExportTypeKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['exports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .stages(params2)
          .exports(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestapisRestapiIdGatewayresponsesKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/gatewayresponses', params, keyArgs] as const
}

export function useGetRestapisRestapiIdGatewayresponses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdGatewayresponsesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).gatewayresponses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdGatewayresponses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['gatewayresponses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdGatewayresponsesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['gatewayresponses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).gatewayresponses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestapisRestapiIdModelsModelNameDefaultTemplateKey(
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

export function useGetRestapisRestapiIdModelsModelNameDefaultTemplate<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdModelsModelNameDefaultTemplateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .models(params2)
          .default_template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdModelsModelNameDefaultTemplate<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdModelsModelNameDefaultTemplateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.restapis>['models']>['default_template']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .models(params2)
          .default_template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestapisRestapiIdResourcesKey(
  params: Parameters<typeof client.restapis>[0],
  options?: Parameters<ReturnType<typeof client.restapis>['resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restapis', '/restapis/{restapi_id}/resources', params, keyArgs] as const
}

export function useGetRestapisRestapiIdResources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['resources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdResourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdResources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restapis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.restapis>['resources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdResourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restapis>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.restapis(params).resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestapisRestapiIdStagesStageNameSdksSdkTypeKey(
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

export function useGetRestapisRestapiIdStagesStageNameSdksSdkType<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdStagesStageNameSdksSdkTypeKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .stages(params2)
          .sdks(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestapisRestapiIdStagesStageNameSdksSdkType<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestapisRestapiIdStagesStageNameSdksSdkTypeKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client.restapis>['stages']>['sdks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .restapis(params)
          .stages(params2)
          .sdks(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSdktypesSdktypeIdKey(params: Parameters<typeof client.sdktypes>[0]) {
  return ['sdktypes', '/sdktypes/{sdktype_id}', params] as const
}

export function useGetSdktypesSdktypeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sdktypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sdktypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSdktypesSdktypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sdktypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSdktypesSdktypeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sdktypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sdktypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSdktypesSdktypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sdktypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sdktypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSdktypesKey(options?: Parameters<typeof client.sdktypes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sdktypes', '/sdktypes', keyArgs] as const
}

export function useGetSdktypes<
  TError = Exclude<Awaited<ReturnType<typeof client.sdktypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sdktypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sdktypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSdktypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sdktypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sdktypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSdktypes<
  TError = Exclude<Awaited<ReturnType<typeof client.sdktypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sdktypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sdktypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSdktypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sdktypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sdktypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{resource_arn}', params, keyArgs] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTagsResourceArnKey() {
  return ['tags', '/tags/{resource_arn}', 'PUT'] as const
}

export function usePutTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsageplansUsageplanIdUsageStartDateEndDateKey(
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

export function useGetUsageplansUsageplanIdUsageStartDateEndDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageplansUsageplanIdUsageStartDateEndDateKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .usageplans(params)
          ['usage#startDate&endDate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsageplansUsageplanIdUsageStartDateEndDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageplansUsageplanIdUsageStartDateEndDateKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usageplans>['usage#startDate&endDate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .usageplans(params)
          ['usage#startDate&endDate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApikeysModeImportFormatKey() {
  return ['apikeys#mode=import&format', '/apikeys#mode=import&format', 'POST'] as const
}

export function usePostApikeysModeImportFormat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apikeys#mode=import&format']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apikeys#mode=import&format']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['apikeys#mode=import&format']['post']>[0]
      options: Parameters<(typeof client)['apikeys#mode=import&format']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApikeysModeImportFormatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['apikeys#mode=import&format']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['apikeys#mode=import&format']['post']>[0]
        options: Parameters<(typeof client)['apikeys#mode=import&format']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['apikeys#mode=import&format']['post']>[0]
            options: Parameters<(typeof client)['apikeys#mode=import&format']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['apikeys#mode=import&format'].post(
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

export function getPostRestapisModeImportKey() {
  return ['restapis#mode=import', '/restapis#mode=import', 'POST'] as const
}

export function usePostRestapisModeImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['restapis#mode=import']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['restapis#mode=import']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['restapis#mode=import']['post']>[0]
      options: Parameters<(typeof client)['restapis#mode=import']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestapisModeImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['restapis#mode=import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['restapis#mode=import']['post']>[0]
        options: Parameters<(typeof client)['restapis#mode=import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['restapis#mode=import']['post']>[0]
            options: Parameters<(typeof client)['restapis#mode=import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['restapis#mode=import'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsageplansUsageplanIdKeysKeyIdUsageKey() {
  return ['usageplans', '/usageplans/{usageplanId}/keys/{keyId}/usage', 'PATCH'] as const
}

export function usePatchUsageplansUsageplanIdKeysKeyIdUsage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.usageplans>[0],
  params2: Parameters<ReturnType<typeof client.usageplans>['keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsageplansUsageplanIdKeysKeyIdUsageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']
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
              ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.usageplans>['keys']>['usage']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .usageplans(params)
          .keys(params2)
          .usage.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
