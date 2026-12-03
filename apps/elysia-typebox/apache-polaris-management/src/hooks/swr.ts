import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCatalogsKey() {
  return ['catalogs'] as const
}

export function getPrincipalRolesKey() {
  return ['principal-roles'] as const
}

export function getPrincipalsKey() {
  return ['principals'] as const
}

export function getGetCatalogsKey() {
  return ['catalogs', '/catalogs'] as const
}

export function useGetCatalogs<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.catalogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCatalogsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogs<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.catalogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCatalogsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCatalogsKey() {
  return ['catalogs', '/catalogs', 'POST'] as const
}

export function usePostCatalogs<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.catalogs.post>[0]
      options?: Parameters<typeof client.catalogs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.catalogs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.catalogs.post>[0]
        options?: Parameters<typeof client.catalogs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.catalogs.post>[0]
            options?: Parameters<typeof client.catalogs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsCatalogNameKey(params: Parameters<typeof client.catalogs>[0]) {
  return ['catalogs', '/catalogs/{catalogName}', params] as const
}

export function useGetCatalogsCatalogName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsCatalogName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCatalogsCatalogNameKey() {
  return ['catalogs', '/catalogs/{catalogName}', 'PUT'] as const
}

export function usePutCatalogsCatalogName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCatalogsCatalogNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.catalogs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCatalogsCatalogNameKey() {
  return ['catalogs', '/catalogs/{catalogName}', 'DELETE'] as const
}

export function useDeleteCatalogsCatalogName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCatalogsCatalogNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.catalogs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPrincipalsKey() {
  return ['principals', '/principals'] as const
}

export function useGetPrincipals<
  TError = Exclude<Awaited<ReturnType<typeof client.principals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.principals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.principals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPrincipalsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.principals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.principals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrincipals<
  TError = Exclude<Awaited<ReturnType<typeof client.principals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.principals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.principals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPrincipalsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.principals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.principals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPrincipalsKey() {
  return ['principals', '/principals', 'POST'] as const
}

export function usePostPrincipals<
  TError = Exclude<Awaited<ReturnType<typeof client.principals.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.principals.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.principals.post>[0]
      options?: Parameters<typeof client.principals.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPrincipalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.principals.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.principals.post>[0]
        options?: Parameters<typeof client.principals.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.principals.post>[0]
            options?: Parameters<typeof client.principals.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.principals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPrincipalsPrincipalNameKey(params: Parameters<typeof client.principals>[0]) {
  return ['principals', '/principals/{principalName}', params] as const
}

export function useGetPrincipalsPrincipalName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.principals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalsPrincipalNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.principals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrincipalsPrincipalName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.principals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalsPrincipalNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.principals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPrincipalsPrincipalNameKey() {
  return ['principals', '/principals/{principalName}', 'PUT'] as const
}

export function usePutPrincipalsPrincipalName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.principals>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.principals>['put']>[0]
        options?: Parameters<ReturnType<typeof client.principals>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPrincipalsPrincipalNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.principals>['put']>[0]
        options?: Parameters<ReturnType<typeof client.principals>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.principals>['put']>[0]
            options?: Parameters<ReturnType<typeof client.principals>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.principals(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePrincipalsPrincipalNameKey() {
  return ['principals', '/principals/{principalName}', 'DELETE'] as const
}

export function useDeletePrincipalsPrincipalName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.principals>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.principals>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePrincipalsPrincipalNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.principals>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.principals>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.principals>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.principals>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.principals(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPrincipalsPrincipalNameRotateKey() {
  return ['principals', '/principals/{principalName}/rotate', 'POST'] as const
}

export function usePostPrincipalsPrincipalNameRotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['rotate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.principals>['rotate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.principals>['rotate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPrincipalsPrincipalNameRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.principals>['rotate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.principals>['rotate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.principals>['rotate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.principals>['rotate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.principals(params).rotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPrincipalsPrincipalNameResetKey() {
  return ['principals', '/principals/{principalName}/reset', 'POST'] as const
}

export function usePostPrincipalsPrincipalNameReset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['reset']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.principals>['reset']['post']>[0]
        options?: Parameters<ReturnType<typeof client.principals>['reset']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPrincipalsPrincipalNameResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.principals>['reset']['post']>[0]
        options?: Parameters<ReturnType<typeof client.principals>['reset']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.principals>['reset']['post']>[0]
            options?: Parameters<ReturnType<typeof client.principals>['reset']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.principals(params).reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPrincipalsPrincipalNamePrincipalRolesKey(
  params: Parameters<typeof client.principals>[0],
) {
  return ['principals', '/principals/{principalName}/principal-roles', params] as const
}

export function useGetPrincipalsPrincipalNamePrincipalRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.principals>['principal-roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalsPrincipalNamePrincipalRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .principals(params)
          ['principal-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrincipalsPrincipalNamePrincipalRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.principals>['principal-roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalsPrincipalNamePrincipalRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .principals(params)
          ['principal-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPrincipalsPrincipalNamePrincipalRolesKey() {
  return ['principals', '/principals/{principalName}/principal-roles', 'PUT'] as const
}

export function usePutPrincipalsPrincipalNamePrincipalRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.principals>['principal-roles']['put']>[0]
        options?: Parameters<ReturnType<typeof client.principals>['principal-roles']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPrincipalsPrincipalNamePrincipalRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.principals>['principal-roles']['put']>[0]
        options?: Parameters<ReturnType<typeof client.principals>['principal-roles']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.principals>['principal-roles']['put']>[0]
            options?: Parameters<ReturnType<typeof client.principals>['principal-roles']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .principals(params)
          ['principal-roles'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleNameKey() {
  return [
    'principals',
    '/principals/{principalName}/principal-roles/{principalRoleName}',
    'DELETE',
  ] as const
}

export function useDeletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.principals>[0],
  params2: Parameters<ReturnType<typeof client.principals>['principal-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']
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
              ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .principals(params)
          ['principal-roles'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPrincipalRolesKey() {
  return ['principal-roles', '/principal-roles'] as const
}

export function useGetPrincipalRoles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['principal-roles']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['principal-roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['principal-roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPrincipalRolesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['principal-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['principal-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrincipalRoles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['principal-roles']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['principal-roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['principal-roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPrincipalRolesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['principal-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['principal-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPrincipalRolesKey() {
  return ['principal-roles', '/principal-roles', 'POST'] as const
}

export function usePostPrincipalRoles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['principal-roles']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['principal-roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['principal-roles']['post']>[0]
      options?: Parameters<(typeof client)['principal-roles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPrincipalRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['principal-roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['principal-roles']['post']>[0]
        options?: Parameters<(typeof client)['principal-roles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['principal-roles']['post']>[0]
            options?: Parameters<(typeof client)['principal-roles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['principal-roles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPrincipalRolesPrincipalRoleNameKey(
  params: Parameters<(typeof client)['principal-roles']>[0],
) {
  return ['principal-roles', '/principal-roles/{principalRoleName}', params] as const
}

export function useGetPrincipalRolesPrincipalRoleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['principal-roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalRolesPrincipalRoleNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['principal-roles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrincipalRolesPrincipalRoleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['principal-roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalRolesPrincipalRoleNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['principal-roles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPrincipalRolesPrincipalRoleNameKey() {
  return ['principal-roles', '/principal-roles/{principalRoleName}', 'PUT'] as const
}

export function usePutPrincipalRolesPrincipalRoleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['principal-roles']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['principal-roles']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPrincipalRolesPrincipalRoleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['principal-roles']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['principal-roles']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['principal-roles']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['principal-roles']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['principal-roles'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePrincipalRolesPrincipalRoleNameKey() {
  return ['principal-roles', '/principal-roles/{principalRoleName}', 'DELETE'] as const
}

export function useDeletePrincipalRolesPrincipalRoleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['principal-roles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['principal-roles']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePrincipalRolesPrincipalRoleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['principal-roles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['principal-roles']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['principal-roles']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['principal-roles']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['principal-roles'](params).delete(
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

export function getGetPrincipalRolesPrincipalRoleNamePrincipalsKey(
  params: Parameters<(typeof client)['principal-roles']>[0],
) {
  return ['principal-roles', '/principal-roles/{principalRoleName}/principals', params] as const
}

export function useGetPrincipalRolesPrincipalRoleNamePrincipals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['principal-roles']>['principals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalRolesPrincipalRoleNamePrincipalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['principal-roles'](params).principals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrincipalRolesPrincipalRoleNamePrincipals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['principal-roles']>['principals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalRolesPrincipalRoleNamePrincipalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['principal-roles'](params).principals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameKey(
  params: Parameters<(typeof client)['principal-roles']>[0],
  params2: Parameters<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>[0],
) {
  return [
    'principal-roles',
    '/principal-roles/{principalRoleName}/catalog-roles/{catalogName}',
    params,
    params2,
  ] as const
}

export function useGetPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  params2: Parameters<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['principal-roles'](params)
          ['catalog-roles'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  params2: Parameters<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['principal-roles'](params)
          ['catalog-roles'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameKey() {
  return [
    'principal-roles',
    '/principal-roles/{principalRoleName}/catalog-roles/{catalogName}',
    'PUT',
  ] as const
}

export function usePutPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  params2: Parameters<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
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
              ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['principal-roles'](params)
          ['catalog-roles'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleNameKey() {
  return [
    'principal-roles',
    '/principal-roles/{principalRoleName}/catalog-roles/{catalogName}/{catalogRoleName}',
    'DELETE',
  ] as const
}

export function useDeletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  params2: Parameters<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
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
            ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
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
            ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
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
                ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['principal-roles'](params)
          ['catalog-roles'](params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsCatalogNameCatalogRolesKey(
  params: Parameters<typeof client.catalogs>[0],
) {
  return ['catalogs', '/catalogs/{catalogName}/catalog-roles', params] as const
}

export function useGetCatalogsCatalogNameCatalogRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogNameCatalogRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs(params)['catalog-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsCatalogNameCatalogRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogNameCatalogRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs(params)['catalog-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCatalogsCatalogNameCatalogRolesKey() {
  return ['catalogs', '/catalogs/{catalogName}/catalog-roles', 'POST'] as const
}

export function usePostCatalogsCatalogNameCatalogRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsCatalogNameCatalogRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          ['catalog-roles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsCatalogNameCatalogRolesCatalogRoleNameKey(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
) {
  return [
    'catalogs',
    '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}',
    params,
    params2,
  ] as const
}

export function useGetCatalogsCatalogNameCatalogRolesCatalogRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogNameCatalogRolesCatalogRoleNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          ['catalog-roles'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsCatalogNameCatalogRolesCatalogRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogNameCatalogRolesCatalogRoleNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          ['catalog-roles'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCatalogsCatalogNameCatalogRolesCatalogRoleNameKey() {
  return ['catalogs', '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}', 'PUT'] as const
}

export function usePutCatalogsCatalogNameCatalogRolesCatalogRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCatalogsCatalogNameCatalogRolesCatalogRoleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']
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
              ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          ['catalog-roles'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCatalogsCatalogNameCatalogRolesCatalogRoleNameKey() {
  return ['catalogs', '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}', 'DELETE'] as const
}

export function useDeleteCatalogsCatalogNameCatalogRolesCatalogRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCatalogsCatalogNameCatalogRolesCatalogRoleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']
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
              ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          ['catalog-roles'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesKey(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
) {
  return [
    'catalogs',
    '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/principal-roles',
    params,
    params2,
  ] as const
}

export function useGetCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.catalogs>['catalog-roles']
            >['principal-roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.catalogs>['catalog-roles']
            >['principal-roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          ['catalog-roles'](params2)
          ['principal-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.catalogs>['catalog-roles']
            >['principal-roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.catalogs>['catalog-roles']
            >['principal-roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          ['catalog-roles'](params2)
          ['principal-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsKey(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
) {
  return [
    'catalogs',
    '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/grants',
    params,
    params2,
  ] as const
}

export function useGetCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          ['catalog-roles'](params2)
          .grants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          ['catalog-roles'](params2)
          .grants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsKey() {
  return [
    'catalogs',
    '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/grants',
    'PUT',
  ] as const
}

export function usePutCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']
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
              ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          ['catalog-roles'](params2)
          .grants.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsKey() {
  return [
    'catalogs',
    '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/grants',
    'POST',
  ] as const
}

export function usePostCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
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
              ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          ['catalog-roles'](params2)
          .grants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
