import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1alpha1Key() {
  return ['v1alpha1'] as const
}

export function getGetV1alpha1CustomersKey(
  options?: Parameters<typeof client.v1alpha1.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/customers', keyArgs] as const
}

export function useGetV1alpha1Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1alpha1.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1alpha1.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1CustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1alpha1.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha1Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1alpha1.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1alpha1.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1CustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1alpha1.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1alpha1CustomersProvisionDeploymentKey() {
  return ['v1alpha1', '/v1alpha1/customers:provisionDeployment', 'POST'] as const
}

export function usePostV1alpha1CustomersProvisionDeployment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1CustomersProvisionDeploymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>[0]
        options?: Parameters<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>[0]
            options?: Parameters<
              (typeof client.v1alpha1)['customers:provisionDeployment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1['customers:provisionDeployment'].post(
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

export function getPostV1alpha1InstallerGenerateSecretKey() {
  return ['v1alpha1', '/v1alpha1/installer:generateSecret', 'POST'] as const
}

export function usePostV1alpha1InstallerGenerateSecret<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['installer:generateSecret']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['installer:generateSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1alpha1)['installer:generateSecret']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['installer:generateSecret']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1InstallerGenerateSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1alpha1)['installer:generateSecret']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1alpha1)['installer:generateSecret']['post']>[0]
        options?: Parameters<(typeof client.v1alpha1)['installer:generateSecret']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1alpha1)['installer:generateSecret']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['installer:generateSecret']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1['installer:generateSecret'].post(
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

export function getPostV1alpha1InstallerValidateKey() {
  return ['v1alpha1', '/v1alpha1/installer:validate', 'POST'] as const
}

export function usePostV1alpha1InstallerValidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['installer:validate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['installer:validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1alpha1)['installer:validate']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['installer:validate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1InstallerValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1alpha1)['installer:validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1alpha1)['installer:validate']['post']>[0]
        options?: Parameters<(typeof client.v1alpha1)['installer:validate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1alpha1)['installer:validate']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['installer:validate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1['installer:validate'].post(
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

export function getPostV1alpha1PoliciesGetKey() {
  return ['v1alpha1', '/v1alpha1/policies:get', 'POST'] as const
}

export function usePostV1alpha1PoliciesGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['policies:get']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['policies:get']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1alpha1)['policies:get']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['policies:get']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1PoliciesGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1alpha1)['policies:get']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1alpha1)['policies:get']['post']>[0]
        options?: Parameters<(typeof client.v1alpha1)['policies:get']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1alpha1)['policies:get']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['policies:get']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1['policies:get'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1alpha1PoliciesSetKey() {
  return ['v1alpha1', '/v1alpha1/policies:set', 'POST'] as const
}

export function usePostV1alpha1PoliciesSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['policies:set']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['policies:set']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1alpha1)['policies:set']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['policies:set']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1PoliciesSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1alpha1)['policies:set']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1alpha1)['policies:set']['post']>[0]
        options?: Parameters<(typeof client.v1alpha1)['policies:set']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1alpha1)['policies:set']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['policies:set']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1['policies:set'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1alpha1PoliciesTestKey() {
  return ['v1alpha1', '/v1alpha1/policies:test', 'POST'] as const
}

export function usePostV1alpha1PoliciesTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['policies:test']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['policies:test']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1alpha1)['policies:test']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['policies:test']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1PoliciesTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1alpha1)['policies:test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1alpha1)['policies:test']['post']>[0]
        options?: Parameters<(typeof client.v1alpha1)['policies:test']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1alpha1)['policies:test']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['policies:test']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1['policies:test'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1alpha1NameKey(params: Parameters<typeof client.v1alpha1>[0]) {
  return ['v1alpha1', '/v1alpha1/{name}', params] as const
}

export function useGetV1alpha1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1alpha1NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1alpha1NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1alpha1NameKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'DELETE'] as const
}

export function useDeleteV1alpha1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1alpha1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1alpha1NameKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'PATCH'] as const
}

export function usePatchV1alpha1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1alpha1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1alpha1ParentDeploymentsKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/deployments', params, keyArgs] as const
}

export function useGetV1alpha1ParentDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha1ParentDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1alpha1ParentDeploymentsKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/deployments', 'POST'] as const
}

export function usePostV1alpha1ParentDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1ParentDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1alpha1(params)
          .deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1alpha1ParentDevicesKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/devices', params, keyArgs] as const
}

export function useGetV1alpha1ParentDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha1ParentDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1alpha1ParentDevicesKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/devices', 'POST'] as const
}

export function usePostV1alpha1ParentDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['devices']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['devices']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1ParentDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['devices']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['devices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha1>['devices']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['devices']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1(params).devices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1alpha1ParentDevicesCreateSignedKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/devices:createSigned', 'POST'] as const
}

export function usePostV1alpha1ParentDevicesCreateSigned<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1ParentDevicesCreateSignedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1alpha1(params)
          ['devices:createSigned'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1alpha1ParentNodesKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/nodes', params, keyArgs] as const
}

export function useGetV1alpha1ParentNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentNodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha1ParentNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentNodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1alpha1ParentNodesKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/nodes', 'POST'] as const
}

export function usePostV1alpha1ParentNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1ParentNodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1(params).nodes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
