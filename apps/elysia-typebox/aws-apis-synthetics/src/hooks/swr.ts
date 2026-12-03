import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCanariesKey() {
  return ['canaries'] as const
}

export function getCanaryKey() {
  return ['canary'] as const
}

export function getGroupKey() {
  return ['group'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getResourceKey() {
  return ['resource'] as const
}

export function getRuntimeVersionsKey() {
  return ['runtime-versions'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPatchGroupGroupIdentifierAssociateKey() {
  return ['group', '/group/{groupIdentifier}/associate', 'PATCH'] as const
}

export function usePatchGroupGroupIdentifierAssociate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['associate']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['associate']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.group>['associate']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.group>['associate']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGroupGroupIdentifierAssociateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['associate']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.group>['associate']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.group>['associate']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.group>['associate']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.group>['associate']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.group(params).associate.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCanaryKey() {
  return ['canary', '/canary', 'POST'] as const
}

export function usePostCanary<
  TError = Exclude<Awaited<ReturnType<typeof client.canary.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.canary.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.canary.post>[0]
      options?: Parameters<typeof client.canary.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCanaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.canary.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.canary.post>[0]
        options?: Parameters<typeof client.canary.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.canary.post>[0]
            options?: Parameters<typeof client.canary.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.canary.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupKey() {
  return ['group', '/group', 'POST'] as const
}

export function usePostGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.group.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.group.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.group.post>[0]
      options?: Parameters<typeof client.group.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.group.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.group.post>[0]
        options?: Parameters<typeof client.group.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.group.post>[0]
            options?: Parameters<typeof client.group.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.group.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCanaryNameKey(params: Parameters<typeof client.canary>[0]) {
  return ['canary', '/canary/{name}', params] as const
}

export function useGetCanaryName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.canary>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCanaryNameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.canary(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCanaryName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.canary>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCanaryNameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.canary(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCanaryNameKey() {
  return ['canary', '/canary/{name}', 'DELETE'] as const
}

export function useDeleteCanaryName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.canary>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.canary>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.canary>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCanaryNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.canary>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.canary>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.canary>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.canary>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.canary(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCanaryNameKey() {
  return ['canary', '/canary/{name}', 'PATCH'] as const
}

export function usePatchCanaryName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.canary>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.canary>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.canary>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCanaryNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.canary>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.canary>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.canary>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.canary>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.canary(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupGroupIdentifierKey(params: Parameters<typeof client.group>[0]) {
  return ['group', '/group/{groupIdentifier}', params] as const
}

export function useGetGroupGroupIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.group>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.group>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupGroupIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.group>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupGroupIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.group>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.group>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupGroupIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.group>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGroupGroupIdentifierKey() {
  return ['group', '/group/{groupIdentifier}', 'DELETE'] as const
}

export function useDeleteGroupGroupIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.group>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.group>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.group>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGroupGroupIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.group>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.group>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.group>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.group>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.group(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCanariesKey() {
  return ['canaries', '/canaries', 'POST'] as const
}

export function usePostCanaries<
  TError = Exclude<Awaited<ReturnType<typeof client.canaries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.canaries.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.canaries.post>[0]
      options?: Parameters<typeof client.canaries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCanariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.canaries.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.canaries.post>[0]
        options?: Parameters<typeof client.canaries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.canaries.post>[0]
            options?: Parameters<typeof client.canaries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.canaries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCanariesLastRunKey() {
  return ['canaries', '/canaries/last-run', 'POST'] as const
}

export function usePostCanariesLastRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.canaries)['last-run']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.canaries)['last-run']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.canaries)['last-run']['post']>[0]
      options?: Parameters<(typeof client.canaries)['last-run']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCanariesLastRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.canaries)['last-run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.canaries)['last-run']['post']>[0]
        options?: Parameters<(typeof client.canaries)['last-run']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.canaries)['last-run']['post']>[0]
            options?: Parameters<(typeof client.canaries)['last-run']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.canaries['last-run'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRuntimeVersionsKey() {
  return ['runtime-versions', '/runtime-versions', 'POST'] as const
}

export function usePostRuntimeVersions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['runtime-versions']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['runtime-versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['runtime-versions']['post']>[0]
      options?: Parameters<(typeof client)['runtime-versions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRuntimeVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['runtime-versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['runtime-versions']['post']>[0]
        options?: Parameters<(typeof client)['runtime-versions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['runtime-versions']['post']>[0]
            options?: Parameters<(typeof client)['runtime-versions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['runtime-versions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGroupGroupIdentifierDisassociateKey() {
  return ['group', '/group/{groupIdentifier}/disassociate', 'PATCH'] as const
}

export function usePatchGroupGroupIdentifierDisassociate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['disassociate']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['disassociate']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.group>['disassociate']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.group>['disassociate']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGroupGroupIdentifierDisassociateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['disassociate']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.group>['disassociate']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.group>['disassociate']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.group>['disassociate']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.group>['disassociate']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.group(params).disassociate.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCanaryNameRunsKey() {
  return ['canary', '/canary/{name}/runs', 'POST'] as const
}

export function usePostCanaryNameRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.canary>['runs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.canary>['runs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.canary>['runs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCanaryNameRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.canary>['runs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.canary>['runs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.canary>['runs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.canary>['runs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.canary(params).runs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostResourceResourceArnGroupsKey() {
  return ['resource', '/resource/{resourceArn}/groups', 'POST'] as const
}

export function usePostResourceResourceArnGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource>['groups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resource>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resource>['groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resource>['groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.resource>['groups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResourceResourceArnGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resource>['groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resource>['groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.resource>['groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.resource>['groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.resource>['groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.resource(params).groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupGroupIdentifierResourcesKey() {
  return ['group', '/group/{groupIdentifier}/resources', 'POST'] as const
}

export function usePostGroupGroupIdentifierResources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['resources']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['resources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.group>['resources']['post']>[0]
        options?: Parameters<ReturnType<typeof client.group>['resources']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupGroupIdentifierResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['resources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.group>['resources']['post']>[0]
        options?: Parameters<ReturnType<typeof client.group>['resources']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.group>['resources']['post']>[0]
            options?: Parameters<ReturnType<typeof client.group>['resources']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.group(params).resources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function usePostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.groups.post>[0]
        options?: Parameters<typeof client.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups.post(arg.body, arg.options)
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

export function getPostCanaryNameStartKey() {
  return ['canary', '/canary/{name}/start', 'POST'] as const
}

export function usePostCanaryNameStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.canary>['start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.canary>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.canary>['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCanaryNameStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.canary>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.canary>['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.canary>['start']['post']>[0]
            options?: Parameters<ReturnType<typeof client.canary>['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.canary(params).start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCanaryNameStopKey() {
  return ['canary', '/canary/{name}/stop', 'POST'] as const
}

export function usePostCanaryNameStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.canary>['stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.canary>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.canary>['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCanaryNameStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.canary>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.canary>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.canary>['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.canary>['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.canary>['stop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.canary(params).stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
