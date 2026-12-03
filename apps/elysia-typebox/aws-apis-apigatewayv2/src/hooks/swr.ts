import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getGetV2ApisKey(options?: Parameters<typeof client.v2.apis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis', keyArgs] as const
}

export function useGetV2Apis<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apis.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.apis.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.apis.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.apis.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Apis<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apis.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.apis.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.apis.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.apis.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ApisKey() {
  return ['v2', '/v2/apis', 'PUT'] as const
}

export function usePutV2Apis<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apis.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.apis.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.apis.put>[0]
      options?: Parameters<typeof client.v2.apis.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ApisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.apis.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.apis.put>[0]
        options?: Parameters<typeof client.v2.apis.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.apis.put>[0]
            options?: Parameters<typeof client.v2.apis.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.apis.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ApisKey() {
  return ['v2', '/v2/apis', 'POST'] as const
}

export function usePostV2Apis<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apis.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.apis.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.apis.post>[0]
      options?: Parameters<typeof client.v2.apis.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ApisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.apis.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.apis.post>[0]
        options?: Parameters<typeof client.v2.apis.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.apis.post>[0]
            options?: Parameters<typeof client.v2.apis.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.apis.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DomainnamesDomainNameApimappingsKey(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/domainnames/{domainName}/apimappings', params, keyArgs] as const
}

export function useGetV2DomainnamesDomainNameApimappings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DomainnamesDomainNameApimappingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.domainnames(params).apimappings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DomainnamesDomainNameApimappings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DomainnamesDomainNameApimappingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.domainnames(params).apimappings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2DomainnamesDomainNameApimappingsKey() {
  return ['v2', '/v2/domainnames/{domainName}/apimappings', 'POST'] as const
}

export function usePostV2DomainnamesDomainNameApimappings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DomainnamesDomainNameApimappingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .domainnames(params)
          .apimappings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdAuthorizersKey(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/authorizers', params, keyArgs] as const
}

export function useGetV2ApisApiIdAuthorizers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdAuthorizersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).authorizers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdAuthorizers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdAuthorizersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).authorizers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ApisApiIdAuthorizersKey() {
  return ['v2', '/v2/apis/{apiId}/authorizers', 'POST'] as const
}

export function usePostV2ApisApiIdAuthorizers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ApisApiIdAuthorizersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.apis>['authorizers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.apis(params).authorizers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdDeploymentsKey(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/deployments', params, keyArgs] as const
}

export function useGetV2ApisApiIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ApisApiIdDeploymentsKey() {
  return ['v2', '/v2/apis/{apiId}/deployments', 'POST'] as const
}

export function usePostV2ApisApiIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['deployments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ApisApiIdDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['deployments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['deployments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.apis>['deployments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.apis>['deployments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.apis(params).deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DomainnamesKey(options?: Parameters<typeof client.v2.domainnames.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/domainnames', keyArgs] as const
}

export function useGetV2Domainnames<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domainnames.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.domainnames.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.domainnames.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DomainnamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.domainnames.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.domainnames.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Domainnames<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domainnames.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.domainnames.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.domainnames.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DomainnamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.domainnames.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.domainnames.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2DomainnamesKey() {
  return ['v2', '/v2/domainnames', 'POST'] as const
}

export function usePostV2Domainnames<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domainnames.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.domainnames.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.domainnames.post>[0]
      options?: Parameters<typeof client.v2.domainnames.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DomainnamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.domainnames.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.domainnames.post>[0]
        options?: Parameters<typeof client.v2.domainnames.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.domainnames.post>[0]
            options?: Parameters<typeof client.v2.domainnames.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.domainnames.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdIntegrationsKey(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/integrations', params, keyArgs] as const
}

export function useGetV2ApisApiIdIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdIntegrationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdIntegrationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ApisApiIdIntegrationsKey() {
  return ['v2', '/v2/apis/{apiId}/integrations', 'POST'] as const
}

export function usePostV2ApisApiIdIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['integrations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ApisApiIdIntegrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['integrations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['integrations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.apis>['integrations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.apis>['integrations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .integrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesKey(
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

export function useGetV2ApisApiIdIntegrationsIntegrationIdIntegrationresponses<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesKey(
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
              ReturnType<typeof client.v2.apis>['integrations']
            >['integrationresponses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .apis(params)
          .integrations(params2)
          .integrationresponses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdIntegrationsIntegrationIdIntegrationresponses<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesKey(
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
              ReturnType<typeof client.v2.apis>['integrations']
            >['integrationresponses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .apis(params)
          .integrations(params2)
          .integrationresponses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesKey() {
  return [
    'v2',
    '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.v2.apis>['integrations']
              >['integrationresponses']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.apis>['integrations']
              >['integrationresponses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .integrations(params2)
          .integrationresponses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdModelsKey(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/models', params, keyArgs] as const
}

export function useGetV2ApisApiIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ApisApiIdModelsKey() {
  return ['v2', '/v2/apis/{apiId}/models', 'POST'] as const
}

export function usePostV2ApisApiIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['models']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['models']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ApisApiIdModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['models']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['models']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['models']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.apis>['models']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.apis>['models']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.apis(params).models.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdRoutesKey(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/routes', params, keyArgs] as const
}

export function useGetV2ApisApiIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdRoutesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).routes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdRoutesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).routes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ApisApiIdRoutesKey() {
  return ['v2', '/v2/apis/{apiId}/routes', 'POST'] as const
}

export function usePostV2ApisApiIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['routes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ApisApiIdRoutesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['routes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['routes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.apis>['routes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.apis>['routes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.apis(params).routes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdRoutesRouteIdRouteresponsesKey(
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

export function useGetV2ApisApiIdRoutesRouteIdRouteresponses<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdRoutesRouteIdRouteresponsesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .apis(params)
          .routes(params2)
          .routeresponses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdRoutesRouteIdRouteresponses<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdRoutesRouteIdRouteresponsesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .apis(params)
          .routes(params2)
          .routeresponses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ApisApiIdRoutesRouteIdRouteresponsesKey() {
  return ['v2', '/v2/apis/{apiId}/routes/{routeId}/routeresponses', 'POST'] as const
}

export function usePostV2ApisApiIdRoutesRouteIdRouteresponses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ApisApiIdRoutesRouteIdRouteresponsesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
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
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .routes(params2)
          .routeresponses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdStagesKey(
  params: Parameters<typeof client.v2.apis>[0],
  options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/apis/{apiId}/stages', params, keyArgs] as const
}

export function useGetV2ApisApiIdStages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdStagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).stages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdStages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdStagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).stages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ApisApiIdStagesKey() {
  return ['v2', '/v2/apis/{apiId}/stages', 'POST'] as const
}

export function usePostV2ApisApiIdStages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['stages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ApisApiIdStagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['stages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['stages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.apis>['stages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.apis>['stages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.apis(params).stages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2VpclinksKey(options?: Parameters<typeof client.v2.vpclinks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/vpclinks', keyArgs] as const
}

export function useGetV2Vpclinks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vpclinks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vpclinks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.vpclinks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VpclinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.vpclinks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vpclinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Vpclinks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vpclinks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vpclinks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.vpclinks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VpclinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.vpclinks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vpclinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2VpclinksKey() {
  return ['v2', '/v2/vpclinks', 'POST'] as const
}

export function usePostV2Vpclinks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vpclinks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vpclinks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.vpclinks.post>[0]
      options?: Parameters<typeof client.v2.vpclinks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VpclinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.vpclinks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.vpclinks.post>[0]
        options?: Parameters<typeof client.v2.vpclinks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.vpclinks.post>[0]
            options?: Parameters<typeof client.v2.vpclinks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vpclinks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdStagesStageNameAccesslogsettingsKey() {
  return ['v2', '/v2/apis/{apiId}/stages/{stageName}/accesslogsettings', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ApisApiIdStagesStageNameAccesslogsettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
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
              ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['stages']>['accesslogsettings']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .stages(params2)
          .accesslogsettings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdKey(params: Parameters<typeof client.v2.apis>[0]) {
  return ['v2', '/v2/apis/{apiId}', params] as const
}

export function useGetV2ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2ApisApiIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.apis>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2ApisApiIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ApisApiIdKey() {
  return ['v2', '/v2/apis/{apiId}', 'PUT'] as const
}

export function usePutV2ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ApisApiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.apis>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.apis>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.apis(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdKey() {
  return ['v2', '/v2/apis/{apiId}', 'DELETE'] as const
}

export function useDeleteV2ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.apis>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ApisApiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.apis>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.apis>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.apis>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.apis(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2ApisApiIdKey() {
  return ['v2', '/v2/apis/{apiId}', 'PATCH'] as const
}

export function usePatchV2ApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.apis>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2ApisApiIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.apis>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.apis>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.apis>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.apis(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DomainnamesDomainNameApimappingsApiMappingIdKey(
  params: Parameters<typeof client.v2.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0],
) {
  return ['v2', '/v2/domainnames/{domainName}/apimappings/{apiMappingId}', params, params2] as const
}

export function useGetV2DomainnamesDomainNameApimappingsApiMappingId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DomainnamesDomainNameApimappingsApiMappingIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .domainnames(params)
          .apimappings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DomainnamesDomainNameApimappingsApiMappingId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DomainnamesDomainNameApimappingsApiMappingIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .domainnames(params)
          .apimappings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2DomainnamesDomainNameApimappingsApiMappingIdKey() {
  return ['v2', '/v2/domainnames/{domainName}/apimappings/{apiMappingId}', 'DELETE'] as const
}

export function useDeleteV2DomainnamesDomainNameApimappingsApiMappingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2DomainnamesDomainNameApimappingsApiMappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .domainnames(params)
          .apimappings(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2DomainnamesDomainNameApimappingsApiMappingIdKey() {
  return ['v2', '/v2/domainnames/{domainName}/apimappings/{apiMappingId}', 'PATCH'] as const
}

export function usePatchV2DomainnamesDomainNameApimappingsApiMappingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  params2: Parameters<ReturnType<typeof client.v2.domainnames>['apimappings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2DomainnamesDomainNameApimappingsApiMappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.domainnames>['apimappings']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .domainnames(params)
          .apimappings(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdAuthorizersAuthorizerIdKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/authorizers/{authorizerId}', params, params2] as const
}

export function useGetV2ApisApiIdAuthorizersAuthorizerId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdAuthorizersAuthorizerIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).authorizers(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdAuthorizersAuthorizerId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdAuthorizersAuthorizerIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).authorizers(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdAuthorizersAuthorizerIdKey() {
  return ['v2', '/v2/apis/{apiId}/authorizers/{authorizerId}', 'DELETE'] as const
}

export function useDeleteV2ApisApiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ApisApiIdAuthorizersAuthorizerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .authorizers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2ApisApiIdAuthorizersAuthorizerIdKey() {
  return ['v2', '/v2/apis/{apiId}/authorizers/{authorizerId}', 'PATCH'] as const
}

export function usePatchV2ApisApiIdAuthorizersAuthorizerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['authorizers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2ApisApiIdAuthorizersAuthorizerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['authorizers']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .authorizers(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdCorsKey() {
  return ['v2', '/v2/apis/{apiId}/cors', 'DELETE'] as const
}

export function useDeleteV2ApisApiIdCors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.apis>['cors']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['cors']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.apis>['cors']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['cors']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ApisApiIdCorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.apis>['cors']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.apis>['cors']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.apis>['cors']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.apis>['cors']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.apis>['cors']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.apis(params).cors.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdDeploymentsDeploymentIdKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/deployments/{deploymentId}', params, params2] as const
}

export function useGetV2ApisApiIdDeploymentsDeploymentId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdDeploymentsDeploymentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).deployments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdDeploymentsDeploymentId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdDeploymentsDeploymentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).deployments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdDeploymentsDeploymentIdKey() {
  return ['v2', '/v2/apis/{apiId}/deployments/{deploymentId}', 'DELETE'] as const
}

export function useDeleteV2ApisApiIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ApisApiIdDeploymentsDeploymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .deployments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2ApisApiIdDeploymentsDeploymentIdKey() {
  return ['v2', '/v2/apis/{apiId}/deployments/{deploymentId}', 'PATCH'] as const
}

export function usePatchV2ApisApiIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2ApisApiIdDeploymentsDeploymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['deployments']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .deployments(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DomainnamesDomainNameKey(
  params: Parameters<typeof client.v2.domainnames>[0],
) {
  return ['v2', '/v2/domainnames/{domainName}', params] as const
}

export function useGetV2DomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.domainnames>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DomainnamesDomainNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.domainnames(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.domainnames>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DomainnamesDomainNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.domainnames(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2DomainnamesDomainNameKey() {
  return ['v2', '/v2/domainnames/{domainName}', 'DELETE'] as const
}

export function useDeleteV2DomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.domainnames>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.domainnames>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2DomainnamesDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.domainnames>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.domainnames>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.domainnames>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.domainnames>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.domainnames(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2DomainnamesDomainNameKey() {
  return ['v2', '/v2/domainnames/{domainName}', 'PATCH'] as const
}

export function usePatchV2DomainnamesDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domainnames>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.domainnames>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.domainnames>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2DomainnamesDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domainnames>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.domainnames>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.domainnames>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.domainnames>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.domainnames>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.domainnames(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdIntegrationsIntegrationIdKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/integrations/{integrationId}', params, params2] as const
}

export function useGetV2ApisApiIdIntegrationsIntegrationId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdIntegrationsIntegrationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .apis(params)
          .integrations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdIntegrationsIntegrationId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdIntegrationsIntegrationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .apis(params)
          .integrations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdIntegrationsIntegrationIdKey() {
  return ['v2', '/v2/apis/{apiId}/integrations/{integrationId}', 'DELETE'] as const
}

export function useDeleteV2ApisApiIdIntegrationsIntegrationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ApisApiIdIntegrationsIntegrationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .integrations(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2ApisApiIdIntegrationsIntegrationIdKey() {
  return ['v2', '/v2/apis/{apiId}/integrations/{integrationId}', 'PATCH'] as const
}

export function usePatchV2ApisApiIdIntegrationsIntegrationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2ApisApiIdIntegrationsIntegrationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .integrations(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdKey(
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

export function useGetV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdKey(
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
              ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .apis(params)
          .integrations(params2)
          .integrationresponses(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdKey(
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
              ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .apis(params)
          .integrations(params2)
          .integrationresponses(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdKey() {
  return [
    'v2',
    '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses/{integrationResponseId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .integrations(params2)
          .integrationresponses(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdKey() {
  return [
    'v2',
    '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses/{integrationResponseId}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['integrations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['integrations']>['integrationresponses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .integrations(params2)
          .integrationresponses(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdModelsModelIdKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/models/{modelId}', params, params2] as const
}

export function useGetV2ApisApiIdModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdModelsModelIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).models(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdModelsModelIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).models(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdModelsModelIdKey() {
  return ['v2', '/v2/apis/{apiId}/models/{modelId}', 'DELETE'] as const
}

export function useDeleteV2ApisApiIdModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ApisApiIdModelsModelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['models']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .models(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2ApisApiIdModelsModelIdKey() {
  return ['v2', '/v2/apis/{apiId}/models/{modelId}', 'PATCH'] as const
}

export function usePatchV2ApisApiIdModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2ApisApiIdModelsModelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['models']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .models(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdRoutesRouteIdKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/routes/{routeId}', params, params2] as const
}

export function useGetV2ApisApiIdRoutesRouteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdRoutesRouteIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).routes(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdRoutesRouteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdRoutesRouteIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).routes(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdRoutesRouteIdKey() {
  return ['v2', '/v2/apis/{apiId}/routes/{routeId}', 'DELETE'] as const
}

export function useDeleteV2ApisApiIdRoutesRouteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ApisApiIdRoutesRouteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .routes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2ApisApiIdRoutesRouteIdKey() {
  return ['v2', '/v2/apis/{apiId}/routes/{routeId}', 'PATCH'] as const
}

export function usePatchV2ApisApiIdRoutesRouteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2ApisApiIdRoutesRouteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['routes']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .routes(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKeyKey() {
  return [
    'v2',
    '/v2/apis/{apiId}/routes/{routeId}/requestparameters/{requestParameterKey}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.apis>['routes']>['requestparameters']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .routes(params2)
          .requestparameters(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdKey(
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

export function useGetV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .apis(params)
          .routes(params2)
          .routeresponses(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .apis(params)
          .routes(params2)
          .routeresponses(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdKey() {
  return [
    'v2',
    '/v2/apis/{apiId}/routes/{routeId}/routeresponses/{routeResponseId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .routes(params2)
          .routeresponses(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdKey() {
  return [
    'v2',
    '/v2/apis/{apiId}/routes/{routeId}/routeresponses/{routeResponseId}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['routes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.apis>['routes']>['routeresponses']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .routes(params2)
          .routeresponses(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdStagesStageNameRoutesettingsRouteKeyKey() {
  return ['v2', '/v2/apis/{apiId}/stages/{stageName}/routesettings/{routeKey}', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ApisApiIdStagesStageNameRoutesettingsRouteKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.apis>['stages']>['routesettings']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .stages(params2)
          .routesettings(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdStagesStageNameKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/stages/{stageName}', params, params2] as const
}

export function useGetV2ApisApiIdStagesStageName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdStagesStageNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).stages(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdStagesStageName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdStagesStageNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apis(params).stages(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdStagesStageNameKey() {
  return ['v2', '/v2/apis/{apiId}/stages/{stageName}', 'DELETE'] as const
}

export function useDeleteV2ApisApiIdStagesStageName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ApisApiIdStagesStageNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['stages']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .stages(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2ApisApiIdStagesStageNameKey() {
  return ['v2', '/v2/apis/{apiId}/stages/{stageName}', 'PATCH'] as const
}

export function usePatchV2ApisApiIdStagesStageName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2ApisApiIdStagesStageNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.apis>['stages']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .stages(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2VpclinksVpcLinkIdKey(params: Parameters<typeof client.v2.vpclinks>[0]) {
  return ['v2', '/v2/vpclinks/{vpcLinkId}', params] as const
}

export function useGetV2VpclinksVpcLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vpclinks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vpclinks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VpclinksVpcLinkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vpclinks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VpclinksVpcLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vpclinks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vpclinks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VpclinksVpcLinkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vpclinks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2VpclinksVpcLinkIdKey() {
  return ['v2', '/v2/vpclinks/{vpcLinkId}', 'DELETE'] as const
}

export function useDeleteV2VpclinksVpcLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vpclinks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.vpclinks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.vpclinks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2VpclinksVpcLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.vpclinks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.vpclinks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.vpclinks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.vpclinks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vpclinks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2VpclinksVpcLinkIdKey() {
  return ['v2', '/v2/vpclinks/{vpcLinkId}', 'PATCH'] as const
}

export function usePatchV2VpclinksVpcLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vpclinks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.vpclinks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.vpclinks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2VpclinksVpcLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vpclinks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.vpclinks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.vpclinks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.vpclinks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.vpclinks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vpclinks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ApisApiIdStagesStageNameCacheAuthorizersKey() {
  return ['v2', '/v2/apis/{apiId}/stages/{stageName}/cache/authorizers', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['stages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['cache']['authorizers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['cache']['authorizers']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ApisApiIdStagesStageNameCacheAuthorizersKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['cache']['authorizers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.apis>['stages']>['cache']['authorizers']['delete']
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
                ReturnType<typeof client.v2.apis>['stages']
              >['cache']['authorizers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.apis>['stages']
              >['cache']['authorizers']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .apis(params)
          .stages(params2)
          .cache.authorizers.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ApisApiIdModelsModelIdTemplateKey(
  params: Parameters<typeof client.v2.apis>[0],
  params2: Parameters<ReturnType<typeof client.v2.apis>['models']>[0],
) {
  return ['v2', '/v2/apis/{apiId}/models/{modelId}/template', params, params2] as const
}

export function useGetV2ApisApiIdModelsModelIdTemplate<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdModelsModelIdTemplateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .apis(params)
          .models(params2)
          .template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ApisApiIdModelsModelIdTemplate<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ApisApiIdModelsModelIdTemplateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.apis>['models']>['template']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .apis(params)
          .models(params2)
          .template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2TagsResourceArnKey(params: Parameters<typeof client.v2.tags>[0]) {
  return ['v2', '/v2/tags/{resource-arn}', params] as const
}

export function useGetV2TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2TagsResourceArnKey() {
  return ['v2', '/v2/tags/{resource-arn}', 'POST'] as const
}

export function usePostV2TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
