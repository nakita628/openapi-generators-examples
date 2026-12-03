import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getVersionsKey() {
  return ['versions'] as const
}

export function getPostVersionsPublishAnonKey() {
  return ['versions', '/versions/publish/anon', 'POST'] as const
}

export function usePostVersionsPublishAnon<
  TError = Exclude<Awaited<ReturnType<typeof client.versions.publish.anon.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.versions.publish.anon.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.versions.publish.anon.post>[0]
      options?: Parameters<typeof client.versions.publish.anon.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVersionsPublishAnonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.versions.publish.anon.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.versions.publish.anon.post>[0]
        options?: Parameters<typeof client.versions.publish.anon.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.versions.publish.anon.post>[0]
            options?: Parameters<typeof client.versions.publish.anon.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.versions.publish.anon.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVersionsVersionIdExportFormatKey(
  params: Parameters<typeof client.versions>[0],
  params2: Parameters<ReturnType<typeof client.versions>['export']>[0],
) {
  return ['versions', '/versions/{versionId}/export/{format}', params, params2] as const
}

export function useGetVersionsVersionIdExportFormat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.versions>[0],
  params2: Parameters<ReturnType<typeof client.versions>['export']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.versions>['export']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVersionsVersionIdExportFormatKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.versions(params).export(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVersionsVersionIdExportFormat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.versions>[0],
  params2: Parameters<ReturnType<typeof client.versions>['export']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.versions>['export']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVersionsVersionIdExportFormatKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.versions(params).export(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVersionsVersionIdImportKey() {
  return ['versions', '/versions/{versionId}/import', 'PUT'] as const
}

export function usePutVersionsVersionIdImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['import']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.versions>['import']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.versions>['import']['put']>[0]
        options?: Parameters<ReturnType<typeof client.versions>['import']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVersionsVersionIdImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.versions>['import']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.versions>['import']['put']>[0]
        options?: Parameters<ReturnType<typeof client.versions>['import']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.versions>['import']['put']>[0]
            options?: Parameters<ReturnType<typeof client.versions>['import']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.versions(params).import.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVersionsVersionIdPublishKey() {
  return ['versions', '/versions/{versionId}/publish', 'POST'] as const
}

export function usePostVersionsVersionIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['publish']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.versions>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVersionsVersionIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.versions>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.versions(params).publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVersionsVersionIdUnpublishKey() {
  return ['versions', '/versions/{versionId}/unpublish', 'PUT'] as const
}

export function usePutVersionsVersionIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['unpublish']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.versions>['unpublish']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[0]
        options?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVersionsVersionIdUnpublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.versions>['unpublish']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[0]
        options?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[0]
            options?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.versions(params).unpublish.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
