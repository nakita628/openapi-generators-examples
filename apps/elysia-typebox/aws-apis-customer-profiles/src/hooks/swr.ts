import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDomainsKey() {
  return ['domains'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getPostDomainsDomainNameProfilesKeysKey() {
  return ['domains', '/domains/{DomainName}/profiles/keys', 'POST'] as const
}

export function usePostDomainsDomainNameProfilesKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['keys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameProfilesKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['profiles']['keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          .profiles.keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainsDomainNameKey(params: Parameters<typeof client.domains>[0]) {
  return ['domains', '/domains/{DomainName}', params] as const
}

export function useGetDomainsDomainName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainsDomainName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDomainsDomainNameKey() {
  return ['domains', '/domains/{DomainName}', 'PUT'] as const
}

export function usePutDomainsDomainName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['put']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDomainsDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['put']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['put']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsDomainNameKey() {
  return ['domains', '/domains/{DomainName}', 'POST'] as const
}

export function usePostDomainsDomainName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDomainsDomainNameKey() {
  return ['domains', '/domains/{DomainName}', 'DELETE'] as const
}

export function useDeleteDomainsDomainName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDomainsDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsDomainNameWorkflowsIntegrationsKey() {
  return ['domains', '/domains/{DomainName}/workflows/integrations', 'POST'] as const
}

export function usePostDomainsDomainNameWorkflowsIntegrations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['workflows']['integrations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['workflows']['integrations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['workflows']['integrations']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.domains>['workflows']['integrations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameWorkflowsIntegrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['workflows']['integrations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['workflows']['integrations']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.domains>['workflows']['integrations']['post']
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
              ReturnType<typeof client.domains>['workflows']['integrations']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.domains>['workflows']['integrations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          .workflows.integrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDomainsDomainNameProfilesKey() {
  return ['domains', '/domains/{DomainName}/profiles', 'PUT'] as const
}

export function usePutDomainsDomainNameProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['put']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDomainsDomainNameProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['put']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['put']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['profiles']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains(params).profiles.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsDomainNameProfilesKey() {
  return ['domains', '/domains/{DomainName}/profiles', 'POST'] as const
}

export function usePostDomainsDomainNameProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['profiles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains(params).profiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsDomainNameIntegrationsDeleteKey() {
  return ['domains', '/domains/{DomainName}/integrations/delete', 'POST'] as const
}

export function usePostDomainsDomainNameIntegrationsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['integrations']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['integrations']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['integrations']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameIntegrationsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['integrations']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['integrations']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['integrations']['delete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.domains>['integrations']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          .integrations.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsDomainNameProfilesDeleteKey() {
  return ['domains', '/domains/{DomainName}/profiles/delete', 'POST'] as const
}

export function usePostDomainsDomainNameProfilesDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['delete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameProfilesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['profiles']['delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          .profiles.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsDomainNameProfilesKeysDeleteKey() {
  return ['domains', '/domains/{DomainName}/profiles/keys/delete', 'POST'] as const
}

export function usePostDomainsDomainNameProfilesKeysDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameProfilesKeysDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']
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
              ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          .profiles.keys.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsDomainNameProfilesObjectsDeleteKey() {
  return ['domains', '/domains/{DomainName}/profiles/objects/delete', 'POST'] as const
}

export function usePostDomainsDomainNameProfilesObjectsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameProfilesObjectsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']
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
              ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          .profiles.objects.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainsDomainNameObjectTypesObjectTypeNameKey(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['object-types']>[0],
) {
  return [
    'domains',
    '/domains/{DomainName}/object-types/{ObjectTypeName}',
    params,
    params2,
  ] as const
}

export function useGetDomainsDomainNameObjectTypesObjectTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['object-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameObjectTypesObjectTypeNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .domains(params)
          ['object-types'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainsDomainNameObjectTypesObjectTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['object-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameObjectTypesObjectTypeNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .domains(params)
          ['object-types'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDomainsDomainNameObjectTypesObjectTypeNameKey() {
  return ['domains', '/domains/{DomainName}/object-types/{ObjectTypeName}', 'PUT'] as const
}

export function usePutDomainsDomainNameObjectTypesObjectTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['object-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.domains>['object-types']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.domains>['object-types']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDomainsDomainNameObjectTypesObjectTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.domains>['object-types']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.domains>['object-types']>['put']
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
              ReturnType<ReturnType<typeof client.domains>['object-types']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.domains>['object-types']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          ['object-types'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDomainsDomainNameObjectTypesObjectTypeNameKey() {
  return ['domains', '/domains/{DomainName}/object-types/{ObjectTypeName}', 'DELETE'] as const
}

export function useDeleteDomainsDomainNameObjectTypesObjectTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['object-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDomainsDomainNameObjectTypesObjectTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']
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
              ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          ['object-types'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainsDomainNameWorkflowsWorkflowIdKey(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['workflows']>[0],
) {
  return ['domains', '/domains/{DomainName}/workflows/{WorkflowId}', params, params2] as const
}

export function useGetDomainsDomainNameWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameWorkflowsWorkflowIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains(params).workflows(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainsDomainNameWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameWorkflowsWorkflowIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains(params).workflows(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDomainsDomainNameWorkflowsWorkflowIdKey() {
  return ['domains', '/domains/{DomainName}/workflows/{WorkflowId}', 'DELETE'] as const
}

export function useDeleteDomainsDomainNameWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDomainsDomainNameWorkflowsWorkflowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']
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
              ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          .workflows(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsDomainNameIdentityResolutionJobsAutoMergingPreviewKey() {
  return [
    'domains',
    '/domains/{DomainName}/identity-resolution-jobs/auto-merging-preview',
    'POST',
  ] as const
}

export function usePostDomainsDomainNameIdentityResolutionJobsAutoMergingPreview<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.domains
        >['identity-resolution-jobs']['auto-merging-preview']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.domains
            >['identity-resolution-jobs']['auto-merging-preview']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.domains
          >['identity-resolution-jobs']['auto-merging-preview']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.domains
          >['identity-resolution-jobs']['auto-merging-preview']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameIdentityResolutionJobsAutoMergingPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.domains
            >['identity-resolution-jobs']['auto-merging-preview']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.domains
          >['identity-resolution-jobs']['auto-merging-preview']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.domains
          >['identity-resolution-jobs']['auto-merging-preview']['post']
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
                typeof client.domains
              >['identity-resolution-jobs']['auto-merging-preview']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.domains
              >['identity-resolution-jobs']['auto-merging-preview']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          ['identity-resolution-jobs']['auto-merging-preview'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainsDomainNameIdentityResolutionJobsJobIdKey(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['identity-resolution-jobs']>[0],
) {
  return [
    'domains',
    '/domains/{DomainName}/identity-resolution-jobs/{JobId}',
    params,
    params2,
  ] as const
}

export function useGetDomainsDomainNameIdentityResolutionJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['identity-resolution-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameIdentityResolutionJobsJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .domains(params)
          ['identity-resolution-jobs'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainsDomainNameIdentityResolutionJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['identity-resolution-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameIdentityResolutionJobsJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .domains(params)
          ['identity-resolution-jobs'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDomainsDomainNameIntegrationsKey(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['integrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/{DomainName}/integrations', params, keyArgs] as const
}

export function useGetDomainsDomainNameIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domains>['integrations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameIntegrationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains(params).integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainsDomainNameIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domains>['integrations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameIntegrationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains(params).integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDomainsDomainNameIntegrationsKey() {
  return ['domains', '/domains/{DomainName}/integrations', 'PUT'] as const
}

export function usePutDomainsDomainNameIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['integrations']['put']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['integrations']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDomainsDomainNameIntegrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['integrations']['put']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['integrations']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['integrations']['put']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['integrations']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains(params).integrations.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsDomainNameIntegrationsKey() {
  return ['domains', '/domains/{DomainName}/integrations', 'POST'] as const
}

export function usePostDomainsDomainNameIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['integrations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['integrations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameIntegrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['integrations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['integrations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['integrations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['integrations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          .integrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainsDomainNameMatchesKey(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/{DomainName}/matches', params, keyArgs] as const
}

export function useGetDomainsDomainNameMatches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['matches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['matches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domains>['matches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameMatchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['matches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains(params).matches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainsDomainNameMatches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['matches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['matches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domains>['matches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameMatchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['matches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains(params).matches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTemplatesTemplateIdKey(params: Parameters<typeof client.templates>[0]) {
  return ['templates', '/templates/{TemplateId}', params] as const
}

export function useGetTemplatesTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplatesTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDomainsDomainNameWorkflowsWorkflowIdStepsKey(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'domains',
    '/domains/{DomainName}/workflows/{WorkflowId}/steps',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDomainsDomainNameWorkflowsWorkflowIdSteps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameWorkflowsWorkflowIdStepsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .domains(params)
          .workflows(params2)
          .steps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainsDomainNameWorkflowsWorkflowIdSteps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  params2: Parameters<ReturnType<typeof client.domains>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameWorkflowsWorkflowIdStepsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .domains(params)
          .workflows(params2)
          .steps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIntegrationsKey() {
  return ['integrations', '/integrations', 'POST'] as const
}

export function usePostIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.integrations.post>[0]
      options?: Parameters<typeof client.integrations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.integrations.post>[0]
        options?: Parameters<typeof client.integrations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.integrations.post>[0]
            options?: Parameters<typeof client.integrations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainsKey(options?: Parameters<typeof client.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains', keyArgs] as const
}

export function useGetDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDomainsDomainNameIdentityResolutionJobsKey(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/{DomainName}/identity-resolution-jobs', params, keyArgs] as const
}

export function useGetDomainsDomainNameIdentityResolutionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameIdentityResolutionJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .domains(params)
          ['identity-resolution-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainsDomainNameIdentityResolutionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameIdentityResolutionJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .domains(params)
          ['identity-resolution-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTemplatesKey(options?: Parameters<typeof client.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates', keyArgs] as const
}

export function useGetTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDomainsDomainNameObjectTypesKey(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['object-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/{DomainName}/object-types', params, keyArgs] as const
}

export function useGetDomainsDomainNameObjectTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['object-types']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['object-types']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domains>['object-types']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameObjectTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['object-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains(params)['object-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainsDomainNameObjectTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['object-types']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['object-types']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domains>['object-types']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameObjectTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['object-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains(params)['object-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDomainsDomainNameProfilesObjectsKey() {
  return ['domains', '/domains/{DomainName}/profiles/objects', 'PUT'] as const
}

export function usePutDomainsDomainNameProfilesObjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['put']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDomainsDomainNameProfilesObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['put']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['put']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          .profiles.objects.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsDomainNameProfilesObjectsKey() {
  return ['domains', '/domains/{DomainName}/profiles/objects', 'POST'] as const
}

export function usePostDomainsDomainNameProfilesObjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameProfilesObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.domains>['profiles']['objects']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          .profiles.objects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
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
        ? getGetTagsResourceArnKey(params)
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
        ? getGetTagsResourceArnKey(params)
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

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsDomainNameWorkflowsKey() {
  return ['domains', '/domains/{DomainName}/workflows', 'POST'] as const
}

export function usePostDomainsDomainNameWorkflows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['workflows']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['workflows']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['workflows']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['workflows']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameWorkflowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['workflows']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['workflows']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['workflows']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['workflows']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['workflows']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains(params).workflows.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsDomainNameProfilesObjectsMergeKey() {
  return ['domains', '/domains/{DomainName}/profiles/objects/merge', 'POST'] as const
}

export function usePostDomainsDomainNameProfilesObjectsMerge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameProfilesObjectsMergeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']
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
              ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          .profiles.objects.merge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsDomainNameProfilesSearchKey() {
  return ['domains', '/domains/{DomainName}/profiles/search', 'POST'] as const
}

export function usePostDomainsDomainNameProfilesSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['search']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['search']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsDomainNameProfilesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['profiles']['search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.domains>['profiles']['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['search']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['profiles']['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domains(params)
          .profiles.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
