import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAppsKey() {
  return ['apps'] as const
}

export function getArtifactsKey() {
  return ['artifacts'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getGetAppsKey(options?: Parameters<typeof client.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps', keyArgs] as const
}

export function useGetApps<
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAppsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApps<
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAppsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppsKey() {
  return ['apps', '/apps', 'POST'] as const
}

export function usePostApps<
  TError = Exclude<Awaited<ReturnType<typeof client.apps.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.apps.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.apps.post>[0]
      options?: Parameters<typeof client.apps.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.apps.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.apps.post>[0]
        options?: Parameters<typeof client.apps.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.apps.post>[0]
            options?: Parameters<typeof client.apps.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsAppIdBackendenvironmentsKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['backendenvironments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/backendenvironments', params, keyArgs] as const
}

export function useGetAppsAppIdBackendenvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['backendenvironments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['backendenvironments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apps>['backendenvironments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBackendenvironmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['backendenvironments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).backendenvironments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsAppIdBackendenvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['backendenvironments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['backendenvironments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apps>['backendenvironments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBackendenvironmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['backendenvironments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).backendenvironments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppsAppIdBackendenvironmentsKey() {
  return ['apps', '/apps/{appId}/backendenvironments', 'POST'] as const
}

export function usePostAppsAppIdBackendenvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['backendenvironments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['backendenvironments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps>['backendenvironments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['backendenvironments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsAppIdBackendenvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['backendenvironments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps>['backendenvironments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['backendenvironments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.apps>['backendenvironments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['backendenvironments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .apps(params)
          .backendenvironments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsAppIdBranchesKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/branches', params, keyArgs] as const
}

export function useGetAppsAppIdBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apps>['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBranchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsAppIdBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apps>['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBranchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppsAppIdBranchesKey() {
  return ['apps', '/apps/{appId}/branches', 'POST'] as const
}

export function usePostAppsAppIdBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['branches']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['branches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps>['branches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['branches']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsAppIdBranchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['branches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps>['branches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['branches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.apps>['branches']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['branches']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.apps(params).branches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsAppIdBranchesBranchNameDeploymentsKey() {
  return ['apps', '/apps/{appId}/branches/{branchName}/deployments', 'POST'] as const
}

export function usePostAppsAppIdBranchesBranchNameDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsAppIdBranchesBranchNameDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['post']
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
              ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .apps(params)
          .branches(params2)
          .deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsAppIdDomainsKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/domains', params, keyArgs] as const
}

export function useGetAppsAppIdDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apps>['domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdDomainsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsAppIdDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apps>['domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdDomainsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppsAppIdDomainsKey() {
  return ['apps', '/apps/{appId}/domains', 'POST'] as const
}

export function usePostAppsAppIdDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['domains']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['domains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps>['domains']['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['domains']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsAppIdDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['domains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps>['domains']['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['domains']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.apps>['domains']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['domains']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.apps(params).domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsAppIdWebhooksKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/webhooks', params, keyArgs] as const
}

export function useGetAppsAppIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apps>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsAppIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apps>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppsAppIdWebhooksKey() {
  return ['apps', '/apps/{appId}/webhooks', 'POST'] as const
}

export function usePostAppsAppIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['webhooks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['webhooks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsAppIdWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.apps>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['webhooks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.apps(params).webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsAppIdKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}', params] as const
}

export function useGetAppsAppId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAppsAppIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsAppId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAppsAppIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppsAppIdKey() {
  return ['apps', '/apps/{appId}', 'POST'] as const
}

export function usePostAppsAppId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.apps>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps>['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.apps>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps>['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.apps>['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.apps(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppsAppIdKey() {
  return ['apps', '/apps/{appId}', 'DELETE'] as const
}

export function useDeleteAppsAppId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.apps>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppsAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.apps>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.apps>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.apps(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsAppIdBackendenvironmentsEnvironmentNameKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['backendenvironments']>[0],
) {
  return ['apps', '/apps/{appId}/backendenvironments/{environmentName}', params, params2] as const
}

export function useGetAppsAppIdBackendenvironmentsEnvironmentName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['backendenvironments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBackendenvironmentsEnvironmentNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .apps(params)
          .backendenvironments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsAppIdBackendenvironmentsEnvironmentName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['backendenvironments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBackendenvironmentsEnvironmentNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .apps(params)
          .backendenvironments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAppsAppIdBackendenvironmentsEnvironmentNameKey() {
  return ['apps', '/apps/{appId}/backendenvironments/{environmentName}', 'DELETE'] as const
}

export function useDeleteAppsAppIdBackendenvironmentsEnvironmentName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['backendenvironments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppsAppIdBackendenvironmentsEnvironmentNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['delete']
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
              ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['backendenvironments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .apps(params)
          .backendenvironments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsAppIdBranchesBranchNameKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
) {
  return ['apps', '/apps/{appId}/branches/{branchName}', params, params2] as const
}

export function useGetAppsAppIdBranchesBranchName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBranchesBranchNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).branches(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsAppIdBranchesBranchName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBranchesBranchNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).branches(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppsAppIdBranchesBranchNameKey() {
  return ['apps', '/apps/{appId}/branches/{branchName}', 'POST'] as const
}

export function usePostAppsAppIdBranchesBranchName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsAppIdBranchesBranchNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .apps(params)
          .branches(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppsAppIdBranchesBranchNameKey() {
  return ['apps', '/apps/{appId}/branches/{branchName}', 'DELETE'] as const
}

export function useDeleteAppsAppIdBranchesBranchName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppsAppIdBranchesBranchNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['branches']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .apps(params)
          .branches(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsAppIdDomainsDomainNameKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['domains']>[0],
) {
  return ['apps', '/apps/{appId}/domains/{domainName}', params, params2] as const
}

export function useGetAppsAppIdDomainsDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['domains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['domains']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdDomainsDomainNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['domains']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).domains(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsAppIdDomainsDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['domains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['domains']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdDomainsDomainNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['domains']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).domains(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppsAppIdDomainsDomainNameKey() {
  return ['apps', '/apps/{appId}/domains/{domainName}', 'POST'] as const
}

export function usePostAppsAppIdDomainsDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['domains']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['domains']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsAppIdDomainsDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['domains']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .apps(params)
          .domains(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppsAppIdDomainsDomainNameKey() {
  return ['apps', '/apps/{appId}/domains/{domainName}', 'DELETE'] as const
}

export function useDeleteAppsAppIdDomainsDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['domains']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['domains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppsAppIdDomainsDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['domains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['domains']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .apps(params)
          .domains(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsAppIdBranchesBranchNameJobsJobIdKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>[0],
) {
  return [
    'apps',
    '/apps/{appId}/branches/{branchName}/jobs/{jobId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAppsAppIdBranchesBranchNameJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBranchesBranchNameJobsJobIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .apps(params)
          .branches(params2)
          .jobs(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsAppIdBranchesBranchNameJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBranchesBranchNameJobsJobIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .apps(params)
          .branches(params2)
          .jobs(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAppsAppIdBranchesBranchNameJobsJobIdKey() {
  return ['apps', '/apps/{appId}/branches/{branchName}/jobs/{jobId}', 'DELETE'] as const
}

export function useDeleteAppsAppIdBranchesBranchNameJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppsAppIdBranchesBranchNameJobsJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .apps(params)
          .branches(params2)
          .jobs(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksWebhookIdKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{webhookId}', params] as const
}

export function useGetWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhooksWebhookIdKey() {
  return ['webhooks', '/webhooks/{webhookId}', 'POST'] as const
}

export function usePostWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhooks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhooksWebhookIdKey() {
  return ['webhooks', '/webhooks/{webhookId}', 'DELETE'] as const
}

export function useDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsAppIdAccesslogsKey() {
  return ['apps', '/apps/{appId}/accesslogs', 'POST'] as const
}

export function usePostAppsAppIdAccesslogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accesslogs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['accesslogs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps>['accesslogs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['accesslogs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsAppIdAccesslogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps>['accesslogs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apps>['accesslogs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps>['accesslogs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.apps>['accesslogs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['accesslogs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.apps(params).accesslogs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetArtifactsArtifactIdKey(params: Parameters<typeof client.artifacts>[0]) {
  return ['artifacts', '/artifacts/{artifactId}', params] as const
}

export function useGetArtifactsArtifactId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.artifacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.artifacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.artifacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.artifacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtifactsArtifactIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.artifacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.artifacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArtifactsArtifactId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.artifacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.artifacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.artifacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.artifacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArtifactsArtifactIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.artifacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.artifacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppsAppIdBranchesBranchNameJobsJobIdArtifactsKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['artifacts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/branches/{branchName}/jobs/{jobId}/artifacts',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetAppsAppIdBranchesBranchNameJobsJobIdArtifacts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
        >['artifacts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
            >['artifacts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['artifacts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBranchesBranchNameJobsJobIdArtifactsKey(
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
            ReturnType<
              ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
            >['artifacts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .apps(params)
          .branches(params2)
          .jobs(params3)
          .artifacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsAppIdBranchesBranchNameJobsJobIdArtifacts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
        >['artifacts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
            >['artifacts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['artifacts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBranchesBranchNameJobsJobIdArtifactsKey(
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
            ReturnType<
              ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
            >['artifacts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .apps(params)
          .branches(params2)
          .jobs(params3)
          .artifacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppsAppIdBranchesBranchNameJobsKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/branches/{branchName}/jobs', params, params2, keyArgs] as const
}

export function useGetAppsAppIdBranchesBranchNameJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBranchesBranchNameJobsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).branches(params2).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsAppIdBranchesBranchNameJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsAppIdBranchesBranchNameJobsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps(params).branches(params2).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppsAppIdBranchesBranchNameJobsKey() {
  return ['apps', '/apps/{appId}/branches/{branchName}/jobs', 'POST'] as const
}

export function usePostAppsAppIdBranchesBranchNameJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsAppIdBranchesBranchNameJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['post']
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
              ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .apps(params)
          .branches(params2)
          .jobs.post(arg.body, arg.options)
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

export function getPostAppsAppIdBranchesBranchNameDeploymentsStartKey() {
  return ['apps', '/apps/{appId}/branches/{branchName}/deployments/start', 'POST'] as const
}

export function usePostAppsAppIdBranchesBranchNameDeploymentsStart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['start']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['start']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsAppIdBranchesBranchNameDeploymentsStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['start']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['start']['post']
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
              ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['branches']>['deployments']['start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .apps(params)
          .branches(params2)
          .deployments.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppsAppIdBranchesBranchNameJobsJobIdStopKey() {
  return ['apps', '/apps/{appId}/branches/{branchName}/jobs/{jobId}/stop', 'DELETE'] as const
}

export function useDeleteAppsAppIdBranchesBranchNameJobsJobIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>['stop']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
            >['stop']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
          >['stop']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
          >['stop']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppsAppIdBranchesBranchNameJobsJobIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
            >['stop']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
          >['stop']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
          >['stop']['delete']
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
                ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
              >['stop']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['branches']>['jobs']
              >['stop']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .apps(params)
          .branches(params2)
          .jobs(params3)
          .stop.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
