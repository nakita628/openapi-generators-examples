import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1RepositoryExternalConnectionDomainRepositoryExternalConnectionKey() {
  return [
    'v1',
    '/v1/repository/external-connection#domain&repository&external-connection',
    'POST',
  ] as const
}

export function usePostV1RepositoryExternalConnectionDomainRepositoryExternalConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1RepositoryExternalConnectionDomainRepositoryExternalConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
        >[0]
        options: Parameters<
          (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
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
              (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
            >[0]
            options: Parameters<
              (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.repository[
          'external-connection#domain&repository&external-connection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1RepositoryExternalConnectionDomainRepositoryExternalConnectionKey() {
  return [
    'v1',
    '/v1/repository/external-connection#domain&repository&external-connection',
    'DELETE',
  ] as const
}

export function useDeleteV1RepositoryExternalConnectionDomainRepositoryExternalConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
      >[0]
      options: Parameters<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1RepositoryExternalConnectionDomainRepositoryExternalConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
        >[0]
        options: Parameters<
          (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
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
              (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
            >[0]
            options: Parameters<
              (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.repository[
          'external-connection#domain&repository&external-connection'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackageKey() {
  return [
    'v1',
    '/v1/package/versions/copy#domain&source-repository&destination-repository&format&package',
    'POST',
  ] as const
}

export function usePostV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
        >[0]
        options: Parameters<
          (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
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
              (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
            >[0]
            options: Parameters<
              (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.package.versions[
          'copy#domain&source-repository&destination-repository&format&package'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DomainDomainKey(
  options: Parameters<(typeof client.v1)['domain#domain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domain#domain', keyArgs] as const
}

export function useGetV1DomainDomain<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['domain#domain']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainDomainKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['domain#domain'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DomainDomain<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['domain#domain']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainDomainKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['domain#domain'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DomainDomainKey() {
  return ['v1', '/v1/domain#domain', 'POST'] as const
}

export function usePostV1DomainDomain<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['domain#domain']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['domain#domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['domain#domain']['post']>[0]
      options: Parameters<(typeof client.v1)['domain#domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['domain#domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['domain#domain']['post']>[0]
        options: Parameters<(typeof client.v1)['domain#domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['domain#domain']['post']>[0]
            options: Parameters<(typeof client.v1)['domain#domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['domain#domain'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1DomainDomainKey() {
  return ['v1', '/v1/domain#domain', 'DELETE'] as const
}

export function useDeleteV1DomainDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['domain#domain']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['domain#domain']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v1)['domain#domain']['delete']>[0]
      options: Parameters<(typeof client.v1)['domain#domain']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DomainDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['domain#domain']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v1)['domain#domain']['delete']>[0]
        options: Parameters<(typeof client.v1)['domain#domain']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v1)['domain#domain']['delete']>[0]
            options: Parameters<(typeof client.v1)['domain#domain']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['domain#domain'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RepositoryDomainRepositoryKey(
  options: Parameters<(typeof client.v1)['repository#domain&repository']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/repository#domain&repository', keyArgs] as const
}

export function useGetV1RepositoryDomainRepository<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['repository#domain&repository']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RepositoryDomainRepositoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['repository#domain&repository'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RepositoryDomainRepository<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['repository#domain&repository']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RepositoryDomainRepositoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['repository#domain&repository'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1RepositoryDomainRepositoryKey() {
  return ['v1', '/v1/repository#domain&repository', 'PUT'] as const
}

export function usePutV1RepositoryDomainRepository<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['repository#domain&repository']['put']>[0]
      options: Parameters<(typeof client.v1)['repository#domain&repository']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1RepositoryDomainRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['repository#domain&repository']['put']>[0]
        options: Parameters<(typeof client.v1)['repository#domain&repository']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['repository#domain&repository']['put']>[0]
            options: Parameters<(typeof client.v1)['repository#domain&repository']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['repository#domain&repository'].put(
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

export function getPostV1RepositoryDomainRepositoryKey() {
  return ['v1', '/v1/repository#domain&repository', 'POST'] as const
}

export function usePostV1RepositoryDomainRepository<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['repository#domain&repository']['post']>[0]
      options: Parameters<(typeof client.v1)['repository#domain&repository']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RepositoryDomainRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['repository#domain&repository']['post']>[0]
        options: Parameters<(typeof client.v1)['repository#domain&repository']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['repository#domain&repository']['post']>[0]
            options: Parameters<(typeof client.v1)['repository#domain&repository']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['repository#domain&repository'].post(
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

export function getDeleteV1RepositoryDomainRepositoryKey() {
  return ['v1', '/v1/repository#domain&repository', 'DELETE'] as const
}

export function useDeleteV1RepositoryDomainRepository<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v1)['repository#domain&repository']['delete']>[0]
      options: Parameters<(typeof client.v1)['repository#domain&repository']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1RepositoryDomainRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v1)['repository#domain&repository']['delete']>[0]
        options: Parameters<(typeof client.v1)['repository#domain&repository']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v1)['repository#domain&repository']['delete']>[0]
            options: Parameters<(typeof client.v1)['repository#domain&repository']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['repository#domain&repository'].delete(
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

export function getGetV1DomainPermissionsPolicyDomainKey(
  options: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domain/permissions/policy#domain', keyArgs] as const
}

export function useGetV1DomainPermissionsPolicyDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainPermissionsPolicyDomainKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.domain.permissions['policy#domain'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DomainPermissionsPolicyDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DomainPermissionsPolicyDomainKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.domain.permissions['policy#domain'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1DomainPermissionsPolicyDomainKey() {
  return ['v1', '/v1/domain/permissions/policy#domain', 'DELETE'] as const
}

export function useDeleteV1DomainPermissionsPolicyDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['delete']>[0]
      options: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DomainPermissionsPolicyDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['delete']>[0]
        options: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['delete']>[0]
            options: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domain.permissions['policy#domain'].delete(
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

export function getGetV1PackageDomainRepositoryFormatPackageKey(
  options: Parameters<(typeof client.v1)['package#domain&repository&format&package']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/package#domain&repository&format&package', keyArgs] as const
}

export function useGetV1PackageDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['package#domain&repository&format&package']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PackageDomainRepositoryFormatPackageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['package#domain&repository&format&package'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PackageDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['package#domain&repository&format&package']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PackageDomainRepositoryFormatPackageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['package#domain&repository&format&package'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PackageDomainRepositoryFormatPackageKey() {
  return ['v1', '/v1/package#domain&repository&format&package', 'POST'] as const
}

export function usePostV1PackageDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['package#domain&repository&format&package']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['package#domain&repository&format&package']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['package#domain&repository&format&package']['post']>[0]
      options: Parameters<(typeof client.v1)['package#domain&repository&format&package']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PackageDomainRepositoryFormatPackageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['package#domain&repository&format&package']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['package#domain&repository&format&package']['post']>[0]
        options: Parameters<
          (typeof client.v1)['package#domain&repository&format&package']['post']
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
              (typeof client.v1)['package#domain&repository&format&package']['post']
            >[0]
            options: Parameters<
              (typeof client.v1)['package#domain&repository&format&package']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['package#domain&repository&format&package'].post(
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

export function getDeleteV1PackageDomainRepositoryFormatPackageKey() {
  return ['v1', '/v1/package#domain&repository&format&package', 'DELETE'] as const
}

export function useDeleteV1PackageDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['package#domain&repository&format&package']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['package#domain&repository&format&package']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v1)['package#domain&repository&format&package']['delete']>[0]
      options: Parameters<
        (typeof client.v1)['package#domain&repository&format&package']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PackageDomainRepositoryFormatPackageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1)['package#domain&repository&format&package']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.v1)['package#domain&repository&format&package']['delete']
        >[0]
        options: Parameters<
          (typeof client.v1)['package#domain&repository&format&package']['delete']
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
              (typeof client.v1)['package#domain&repository&format&package']['delete']
            >[0]
            options: Parameters<
              (typeof client.v1)['package#domain&repository&format&package']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['package#domain&repository&format&package'].delete(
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

export function getPostV1PackageVersionsDeleteDomainRepositoryFormatPackageKey() {
  return ['v1', '/v1/package/versions/delete#domain&repository&format&package', 'POST'] as const
}

export function usePostV1PackageVersionsDeleteDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PackageVersionsDeleteDomainRepositoryFormatPackageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
        >[0]
        options: Parameters<
          (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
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
              (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
            >[0]
            options: Parameters<
              (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.package.versions[
          'delete#domain&repository&format&package'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1RepositoryPermissionsPoliciesDomainRepositoryKey() {
  return ['v1', '/v1/repository/permissions/policies#domain&repository', 'DELETE'] as const
}

export function useDeleteV1RepositoryPermissionsPoliciesDomainRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policies#domain&repository']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
      >[0]
      options: Parameters<
        (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1RepositoryPermissionsPoliciesDomainRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
        >[0]
        options: Parameters<
          (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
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
              (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
            >[0]
            options: Parameters<
              (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.repository.permissions[
          'policies#domain&repository'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PackageVersionDomainRepositoryFormatPackageVersionKey(
  options: Parameters<
    (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/package/version#domain&repository&format&package&version', keyArgs] as const
}

export function useGetV1PackageVersionDomainRepositoryFormatPackageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PackageVersionDomainRepositoryFormatPackageVersionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.package['version#domain&repository&format&package&version'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PackageVersionDomainRepositoryFormatPackageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PackageVersionDomainRepositoryFormatPackageVersionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.package['version#domain&repository&format&package&version'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PackageVersionsDisposeDomainRepositoryFormatPackageKey() {
  return ['v1', '/v1/package/versions/dispose#domain&repository&format&package', 'POST'] as const
}

export function usePostV1PackageVersionsDisposeDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PackageVersionsDisposeDomainRepositoryFormatPackageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
        >[0]
        options: Parameters<
          (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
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
              (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
            >[0]
            options: Parameters<
              (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.package.versions[
          'dispose#domain&repository&format&package'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AuthorizationTokenDomainKey() {
  return ['v1', '/v1/authorization-token#domain', 'POST'] as const
}

export function usePostV1AuthorizationTokenDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['authorization-token#domain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['authorization-token#domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v1)['authorization-token#domain']['post']>[0]
      options: Parameters<(typeof client.v1)['authorization-token#domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AuthorizationTokenDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['authorization-token#domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v1)['authorization-token#domain']['post']>[0]
        options: Parameters<(typeof client.v1)['authorization-token#domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v1)['authorization-token#domain']['post']>[0]
            options: Parameters<(typeof client.v1)['authorization-token#domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['authorization-token#domain'].post(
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

export function getGetV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetKey(
  options: Parameters<
    (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/package/version/asset#domain&repository&format&package&version&asset',
    keyArgs,
  ] as const
}

export function useGetV1PackageVersionAssetDomainRepositoryFormatPackageVersionAsset<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.package.version[
            'asset#domain&repository&format&package&version&asset'
          ].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PackageVersionAssetDomainRepositoryFormatPackageVersionAsset<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.package.version[
            'asset#domain&repository&format&package&version&asset'
          ].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PackageVersionReadmeDomainRepositoryFormatPackageVersionKey(
  options: Parameters<
    (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/package/version/readme#domain&repository&format&package&version',
    keyArgs,
  ] as const
}

export function useGetV1PackageVersionReadmeDomainRepositoryFormatPackageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PackageVersionReadmeDomainRepositoryFormatPackageVersionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.package.version['readme#domain&repository&format&package&version'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PackageVersionReadmeDomainRepositoryFormatPackageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PackageVersionReadmeDomainRepositoryFormatPackageVersionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.package.version['readme#domain&repository&format&package&version'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1RepositoryEndpointDomainRepositoryFormatKey(
  options: Parameters<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/repository/endpoint#domain&repository&format', keyArgs] as const
}

export function useGetV1RepositoryEndpointDomainRepositoryFormat<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RepositoryEndpointDomainRepositoryFormatKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.repository['endpoint#domain&repository&format'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RepositoryEndpointDomainRepositoryFormat<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RepositoryEndpointDomainRepositoryFormatKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.repository['endpoint#domain&repository&format'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1RepositoryPermissionsPolicyDomainRepositoryKey(
  options: Parameters<
    (typeof client.v1.repository.permissions)['policy#domain&repository']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/repository/permissions/policy#domain&repository', keyArgs] as const
}

export function useGetV1RepositoryPermissionsPolicyDomainRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v1.repository.permissions)['policy#domain&repository']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RepositoryPermissionsPolicyDomainRepositoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.repository.permissions['policy#domain&repository'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RepositoryPermissionsPolicyDomainRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v1.repository.permissions)['policy#domain&repository']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RepositoryPermissionsPolicyDomainRepositoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.repository.permissions['policy#domain&repository'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1RepositoryPermissionsPolicyDomainRepositoryKey() {
  return ['v1', '/v1/repository/permissions/policy#domain&repository', 'PUT'] as const
}

export function usePutV1RepositoryPermissionsPolicyDomainRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v1.repository.permissions)['policy#domain&repository']['put']
      >[0]
      options: Parameters<
        (typeof client.v1.repository.permissions)['policy#domain&repository']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1RepositoryPermissionsPolicyDomainRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.repository.permissions)['policy#domain&repository']['put']
        >[0]
        options: Parameters<
          (typeof client.v1.repository.permissions)['policy#domain&repository']['put']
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
              (typeof client.v1.repository.permissions)['policy#domain&repository']['put']
            >[0]
            options: Parameters<
              (typeof client.v1.repository.permissions)['policy#domain&repository']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.repository.permissions[
          'policy#domain&repository'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DomainsKey() {
  return ['v1', '/v1/domains', 'POST'] as const
}

export function usePostV1Domains<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.domains.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.domains.post>[0]
      options?: Parameters<typeof client.v1.domains.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.domains.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.domains.post>[0]
        options?: Parameters<typeof client.v1.domains.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.domains.post>[0]
            options?: Parameters<typeof client.v1.domains.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PackageVersionAssetsDomainRepositoryFormatPackageVersionKey() {
  return [
    'v1',
    '/v1/package/version/assets#domain&repository&format&package&version',
    'POST',
  ] as const
}

export function usePostV1PackageVersionAssetsDomainRepositoryFormatPackageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PackageVersionAssetsDomainRepositoryFormatPackageVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
        >[0]
        options: Parameters<
          (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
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
              (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
            >[0]
            options: Parameters<
              (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.package.version[
          'assets#domain&repository&format&package&version'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PackageVersionDependenciesDomainRepositoryFormatPackageVersionKey() {
  return [
    'v1',
    '/v1/package/version/dependencies#domain&repository&format&package&version',
    'POST',
  ] as const
}

export function usePostV1PackageVersionDependenciesDomainRepositoryFormatPackageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1PackageVersionDependenciesDomainRepositoryFormatPackageVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
        >[0]
        options: Parameters<
          (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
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
              (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
            >[0]
            options: Parameters<
              (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.package.version[
          'dependencies#domain&repository&format&package&version'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PackageVersionsDomainRepositoryFormatPackageKey() {
  return ['v1', '/v1/package/versions#domain&repository&format&package', 'POST'] as const
}

export function usePostV1PackageVersionsDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.package)['versions#domain&repository&format&package']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.package)['versions#domain&repository&format&package']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.v1.package)['versions#domain&repository&format&package']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package)['versions#domain&repository&format&package']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PackageVersionsDomainRepositoryFormatPackageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package)['versions#domain&repository&format&package']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.v1.package)['versions#domain&repository&format&package']['post']
        >[0]
        options: Parameters<
          (typeof client.v1.package)['versions#domain&repository&format&package']['post']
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
              (typeof client.v1.package)['versions#domain&repository&format&package']['post']
            >[0]
            options: Parameters<
              (typeof client.v1.package)['versions#domain&repository&format&package']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.package[
          'versions#domain&repository&format&package'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PackagesDomainRepositoryKey() {
  return ['v1', '/v1/packages#domain&repository', 'POST'] as const
}

export function usePostV1PackagesDomainRepository<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['packages#domain&repository']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['packages#domain&repository']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v1)['packages#domain&repository']['post']>[0]
      options: Parameters<(typeof client.v1)['packages#domain&repository']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PackagesDomainRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['packages#domain&repository']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v1)['packages#domain&repository']['post']>[0]
        options: Parameters<(typeof client.v1)['packages#domain&repository']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v1)['packages#domain&repository']['post']>[0]
            options: Parameters<(typeof client.v1)['packages#domain&repository']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['packages#domain&repository'].post(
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

export function getPostV1RepositoriesKey() {
  return ['v1', '/v1/repositories', 'POST'] as const
}

export function usePostV1Repositories<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.repositories.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.repositories.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.repositories.post>[0]
      options?: Parameters<typeof client.v1.repositories.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RepositoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.repositories.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.repositories.post>[0]
        options?: Parameters<typeof client.v1.repositories.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.repositories.post>[0]
            options?: Parameters<typeof client.v1.repositories.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.repositories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DomainRepositoriesDomainKey() {
  return ['v1', '/v1/domain/repositories#domain', 'POST'] as const
}

export function usePostV1DomainRepositoriesDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.domain)['repositories#domain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.domain)['repositories#domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v1.domain)['repositories#domain']['post']>[0]
      options: Parameters<(typeof client.v1.domain)['repositories#domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainRepositoriesDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.domain)['repositories#domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v1.domain)['repositories#domain']['post']>[0]
        options: Parameters<(typeof client.v1.domain)['repositories#domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v1.domain)['repositories#domain']['post']>[0]
            options: Parameters<(typeof client.v1.domain)['repositories#domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domain['repositories#domain'].post(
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

export function getPostV1TagsResourceArnKey() {
  return ['v1', '/v1/tags#resourceArn', 'POST'] as const
}

export function usePostV1TagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['tags#resourceArn']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['tags#resourceArn']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v1)['tags#resourceArn']['post']>[0]
      options: Parameters<(typeof client.v1)['tags#resourceArn']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['tags#resourceArn']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v1)['tags#resourceArn']['post']>[0]
        options: Parameters<(typeof client.v1)['tags#resourceArn']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v1)['tags#resourceArn']['post']>[0]
            options: Parameters<(typeof client.v1)['tags#resourceArn']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['tags#resourceArn'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256Key() {
  return [
    'v1',
    '/v1/package/version/publish#domain&repository&format&package&version&asset&x-amz-content-sha256',
    'POST',
  ] as const
}

export function usePostV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
        >[0]
        options: Parameters<
          (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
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
              (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
            >[0]
            options: Parameters<
              (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.package.version[
          'publish#domain&repository&format&package&version&asset&x-amz-content-sha256'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1DomainPermissionsPolicyKey() {
  return ['v1', '/v1/domain/permissions/policy', 'PUT'] as const
}

export function usePutV1DomainPermissionsPolicy<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domain.permissions.policy.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.domain.permissions.policy.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.domain.permissions.policy.put>[0]
      options?: Parameters<typeof client.v1.domain.permissions.policy.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1DomainPermissionsPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.domain.permissions.policy.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.domain.permissions.policy.put>[0]
        options?: Parameters<typeof client.v1.domain.permissions.policy.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.domain.permissions.policy.put>[0]
            options?: Parameters<typeof client.v1.domain.permissions.policy.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domain.permissions.policy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TagResourceArnKey() {
  return ['v1', '/v1/tag#resourceArn', 'POST'] as const
}

export function usePostV1TagResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['tag#resourceArn']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['tag#resourceArn']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['tag#resourceArn']['post']>[0]
      options: Parameters<(typeof client.v1)['tag#resourceArn']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TagResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['tag#resourceArn']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['tag#resourceArn']['post']>[0]
        options: Parameters<(typeof client.v1)['tag#resourceArn']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['tag#resourceArn']['post']>[0]
            options: Parameters<(typeof client.v1)['tag#resourceArn']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['tag#resourceArn'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UntagResourceArnKey() {
  return ['v1', '/v1/untag#resourceArn', 'POST'] as const
}

export function usePostV1UntagResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['untag#resourceArn']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['untag#resourceArn']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['untag#resourceArn']['post']>[0]
      options: Parameters<(typeof client.v1)['untag#resourceArn']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UntagResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['untag#resourceArn']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['untag#resourceArn']['post']>[0]
        options: Parameters<(typeof client.v1)['untag#resourceArn']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['untag#resourceArn']['post']>[0]
            options: Parameters<(typeof client.v1)['untag#resourceArn']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['untag#resourceArn'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PackageVersionsUpdateStatusDomainRepositoryFormatPackageKey() {
  return [
    'v1',
    '/v1/package/versions/update_status#domain&repository&format&package',
    'POST',
  ] as const
}

export function usePostV1PackageVersionsUpdateStatusDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PackageVersionsUpdateStatusDomainRepositoryFormatPackageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
        >[0]
        options: Parameters<
          (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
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
              (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
            >[0]
            options: Parameters<
              (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.package.versions[
          'update_status#domain&repository&format&package'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
