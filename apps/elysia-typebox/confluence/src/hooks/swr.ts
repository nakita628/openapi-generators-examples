import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getWikiKey() {
  return ['wiki'] as const
}

export function getGetWikiRestApiAuditKey(
  options?: Parameters<typeof client.wiki.rest.api.audit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/audit', keyArgs] as const
}

export function useGetWikiRestApiAudit<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.audit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiAuditKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.audit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiAudit<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.audit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiAuditKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.audit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiAuditKey() {
  return ['wiki', '/wiki/rest/api/audit', 'POST'] as const
}

export function usePostWikiRestApiAudit<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.audit.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.audit.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wiki.rest.api.audit.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.audit.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiAuditKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wiki.rest.api.audit.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wiki.rest.api.audit.post>[0]
        options?: Parameters<typeof client.wiki.rest.api.audit.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wiki.rest.api.audit.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.audit.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.audit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiAuditExportKey(
  options?: Parameters<typeof client.wiki.rest.api.audit.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/audit/export', keyArgs] as const
}

export function useGetWikiRestApiAuditExport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.audit.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiAuditExportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.audit.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiAuditExport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.audit.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiAuditExportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.audit.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiAuditRetentionKey() {
  return ['wiki', '/wiki/rest/api/audit/retention'] as const
}

export function useGetWikiRestApiAuditRetention<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.audit.retention.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiAuditRetentionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.audit.retention.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiAuditRetention<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.audit.retention.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiAuditRetentionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.audit.retention.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWikiRestApiAuditRetentionKey() {
  return ['wiki', '/wiki/rest/api/audit/retention', 'PUT'] as const
}

export function usePutWikiRestApiAuditRetention<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wiki.rest.api.audit.retention.put>[0]
      options?: Parameters<typeof client.wiki.rest.api.audit.retention.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiAuditRetentionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wiki.rest.api.audit.retention.put>[0]
        options?: Parameters<typeof client.wiki.rest.api.audit.retention.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wiki.rest.api.audit.retention.put>[0]
            options?: Parameters<typeof client.wiki.rest.api.audit.retention.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.audit.retention.put(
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

export function getGetWikiRestApiAuditSinceKey(
  options?: Parameters<typeof client.wiki.rest.api.audit.since.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/audit/since', keyArgs] as const
}

export function useGetWikiRestApiAuditSince<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.audit.since.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiAuditSinceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.audit.since.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiAuditSince<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.audit.since.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiAuditSinceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.audit.since.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiContentArchiveKey() {
  return ['wiki', '/wiki/rest/api/content/archive', 'POST'] as const
}

export function usePostWikiRestApiContentArchive<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.content.archive.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.content.archive.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wiki.rest.api.content.archive.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.content.archive.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiContentArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.content.archive.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wiki.rest.api.content.archive.post>[0]
        options?: Parameters<typeof client.wiki.rest.api.content.archive.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wiki.rest.api.content.archive.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.content.archive.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.content.archive.post(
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

export function getPutWikiRestApiContentBlueprintInstanceDraftIdKey() {
  return ['wiki', '/wiki/rest/api/content/blueprint/instance/{draftId}', 'PUT'] as const
}

export function usePutWikiRestApiContentBlueprintInstanceDraftId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content.blueprint.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiContentBlueprintInstanceDraftIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']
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
              ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.content.blueprint
          .instance(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWikiRestApiContentBlueprintInstanceDraftIdKey() {
  return ['wiki', '/wiki/rest/api/content/blueprint/instance/{draftId}', 'POST'] as const
}

export function usePostWikiRestApiContentBlueprintInstanceDraftId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content.blueprint.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiContentBlueprintInstanceDraftIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']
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
              ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.content.blueprint
          .instance(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiContentSearchKey(
  options: Parameters<typeof client.wiki.rest.api.content.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/search', keyArgs] as const
}

export function useGetWikiRestApiContentSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.content.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.content.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.content.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.content.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWikiRestApiContentIdPageTreeKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/pageTree', 'DELETE'] as const
}

export function useDeleteWikiRestApiContentIdPageTree<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiContentIdPageTreeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']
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
              ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .pageTree.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutWikiRestApiContentPageIdMovePositionTargetIdKey() {
  return ['wiki', '/wiki/rest/api/content/{pageId}/move/{position}/{targetId}', 'PUT'] as const
}

export function usePutWikiRestApiContentPageIdMovePositionTargetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['move']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiContentPageIdMovePositionTargetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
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
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .move(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutWikiRestApiContentIdChildAttachmentKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/child/attachment', 'PUT'] as const
}

export function usePutWikiRestApiContentIdChildAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiContentIdChildAttachmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']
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
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .child.attachment.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWikiRestApiContentIdChildAttachmentKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/child/attachment', 'POST'] as const
}

export function usePostWikiRestApiContentIdChildAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiContentIdChildAttachmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']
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
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .child.attachment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutWikiRestApiContentIdChildAttachmentAttachmentIdKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/child/attachment/{attachmentId}', 'PUT'] as const
}

export function usePutWikiRestApiContentIdChildAttachmentAttachmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiContentIdChildAttachmentAttachmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>['put']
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
                ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .child.attachment(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWikiRestApiContentIdChildAttachmentAttachmentIdDataKey() {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/child/attachment/{attachmentId}/data',
    'POST',
  ] as const
}

export function usePostWikiRestApiContentIdChildAttachmentAttachmentIdData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
        >['data']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
            >['data']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
          >['data']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
          >['data']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiContentIdChildAttachmentAttachmentIdDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
            >['data']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
          >['data']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
          >['data']['post']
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
                ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
              >['data']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
              >['data']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .child.attachment(params2)
          .data.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdChildAttachmentAttachmentIdDownloadKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
    >['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/child/attachment/{attachmentId}/download',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetWikiRestApiContentIdChildAttachmentAttachmentIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
      >['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdChildAttachmentAttachmentIdDownloadKey(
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
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .child.attachment(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdChildAttachmentAttachmentIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
      >['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdChildAttachmentAttachmentIdDownloadKey(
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
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .child.attachment(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdDescendantKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/{id}/descendant', params, keyArgs] as const
}

export function useGetWikiRestApiContentIdDescendant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdDescendantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .descendant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdDescendant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdDescendantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .descendant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdDescendantTypeKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/descendant/{type}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetWikiRestApiContentIdDescendantType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdDescendantTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .descendant(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdDescendantType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdDescendantTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .descendant(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdHistoryVersionMacroIdMacroIdKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
  >[0],
) {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/history/{version}/macro/id/{macroId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetWikiRestApiContentIdHistoryVersionMacroIdMacroId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdHistoryVersionMacroIdMacroIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .history(params2)
          .macro.id(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdHistoryVersionMacroIdMacroId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdHistoryVersionMacroIdMacroIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .history(params2)
          .macro.id(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >['convert']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
      >['convert']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/history/{version}/macro/id/{macroId}/convert/{to}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertTo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
          >['convert']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >['convert']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.wiki.rest.api.content>['history']
                >['macro']['id']
              >['convert']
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
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
        >['convert']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.wiki.rest.api.content>['history']
                >['macro']['id']
              >['convert']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .history(params2)
          .macro.id(params3)
          .convert(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertTo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
          >['convert']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >['convert']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.wiki.rest.api.content>['history']
                >['macro']['id']
              >['convert']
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
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
        >['convert']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.wiki.rest.api.content>['history']
                >['macro']['id']
              >['convert']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .history(params2)
          .macro.id(params3)
          .convert(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >['convert']['async']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
      >['convert']['async']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/history/{version}/macro/id/{macroId}/convert/async/{to}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncTo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
          >['convert']['async']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >['convert']['async']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.wiki.rest.api.content>['history']
                >['macro']['id']
              >['convert']['async']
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
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
        >['convert']['async']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.wiki.rest.api.content>['history']
                >['macro']['id']
              >['convert']['async']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .history(params2)
          .macro.id(params3)
          .convert.async(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncTo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
          >['convert']['async']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >['convert']['async']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.wiki.rest.api.content>['history']
                >['macro']['id']
              >['convert']['async']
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
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
        >['convert']['async']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.wiki.rest.api.content>['history']
                >['macro']['id']
              >['convert']['async']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .history(params2)
          .macro.id(params3)
          .convert.async(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiContentIdLabelKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/label', 'POST'] as const
}

export function usePostWikiRestApiContentIdLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiContentIdLabelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['label']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .label.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiContentIdLabelKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/label', 'DELETE'] as const
}

export function useDeleteWikiRestApiContentIdLabel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>[0]
        options: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiContentIdLabelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>[0]
        options: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['label']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .label.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiContentIdLabelLabelKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/label/{label}', 'DELETE'] as const
}

export function useDeleteWikiRestApiContentIdLabelLabel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiContentIdLabelLabelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']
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
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .label(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdNotificationChildCreatedKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/notification/child-created',
    params,
    keyArgs,
  ] as const
}

export function useGetWikiRestApiContentIdNotificationChildCreated<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdNotificationChildCreatedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .notification['child-created'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdNotificationChildCreated<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdNotificationChildCreatedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .notification['child-created'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdNotificationCreatedKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/{id}/notification/created', params, keyArgs] as const
}

export function useGetWikiRestApiContentIdNotificationCreated<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdNotificationCreatedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .notification.created.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdNotificationCreated<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdNotificationCreatedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .notification.created.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiContentIdPagehierarchyCopyKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/pagehierarchy/copy', 'POST'] as const
}

export function usePostWikiRestApiContentIdPagehierarchyCopy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiContentIdPagehierarchyCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']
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
              ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .pagehierarchy.copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWikiRestApiContentIdCopyKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/copy', 'POST'] as const
}

export function usePostWikiRestApiContentIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiContentIdCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWikiRestApiContentIdPermissionCheckKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/permission/check', 'POST'] as const
}

export function usePostWikiRestApiContentIdPermissionCheck<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiContentIdPermissionCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']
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
              ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .permission.check.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdRestrictionKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/{id}/restriction', params, keyArgs] as const
}

export function useGetWikiRestApiContentIdRestriction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdRestrictionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdRestriction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdRestrictionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWikiRestApiContentIdRestrictionKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/restriction', 'PUT'] as const
}

export function usePutWikiRestApiContentIdRestriction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiContentIdRestrictionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']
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
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWikiRestApiContentIdRestrictionKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/restriction', 'POST'] as const
}

export function usePostWikiRestApiContentIdRestriction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiContentIdRestrictionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']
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
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiContentIdRestrictionKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/restriction', 'DELETE'] as const
}

export function useDeleteWikiRestApiContentIdRestriction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiContentIdRestrictionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']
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
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdRestrictionByOperationKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/{id}/restriction/byOperation', params, keyArgs] as const
}

export function useGetWikiRestApiContentIdRestrictionByOperation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdRestrictionByOperationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.byOperation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdRestrictionByOperation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdRestrictionByOperationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.byOperation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdRestrictionByOperationOperationKeyKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetWikiRestApiContentIdRestrictionByOperationOperationKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdRestrictionByOperationOperationKeyKey(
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
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.byOperation(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdRestrictionByOperationOperationKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdRestrictionByOperationOperationKeyKey(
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
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.byOperation(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
    >['byGroupId']
  >[0],
) {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/byGroupId/{groupId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
          >['byGroupId']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
    >['byGroupId']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
              >['byGroupId']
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
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
        >['byGroupId']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdKey(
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
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
              >['byGroupId']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.byOperation(params2)
          .byGroupId(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
          >['byGroupId']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
    >['byGroupId']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
              >['byGroupId']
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
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
        >['byGroupId']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdKey(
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
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
              >['byGroupId']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.byOperation(params2)
          .byGroupId(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdKey() {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/byGroupId/{groupId}',
    'PUT',
  ] as const
}

export function usePutWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
          >['byGroupId']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
    >['byGroupId']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
              >['byGroupId']
            >['put']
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
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['byGroupId']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['byGroupId']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
              >['byGroupId']
            >['put']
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
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['byGroupId']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['byGroupId']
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
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
                >['byGroupId']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
                >['byGroupId']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.byOperation(params2)
          .byGroupId(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdKey() {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/byGroupId/{groupId}',
    'DELETE',
  ] as const
}

export function useDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
          >['byGroupId']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
    >['byGroupId']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
              >['byGroupId']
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
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['byGroupId']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['byGroupId']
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
    getDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
              >['byGroupId']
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
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['byGroupId']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['byGroupId']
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
                  ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
                >['byGroupId']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
                >['byGroupId']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.byOperation(params2)
          .byGroupId(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdRestrictionByOperationOperationKeyUserKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
    >['user']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/user',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetWikiRestApiContentIdRestrictionByOperationOperationKeyUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
        >['user']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['user']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['user']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdRestrictionByOperationOperationKeyUserKey(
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
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['user']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.byOperation(params2)
          .user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdRestrictionByOperationOperationKeyUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
        >['user']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['user']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['user']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdRestrictionByOperationOperationKeyUserKey(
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
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['user']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.byOperation(params2)
          .user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWikiRestApiContentIdRestrictionByOperationOperationKeyUserKey() {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/user',
    'PUT',
  ] as const
}

export function usePutWikiRestApiContentIdRestrictionByOperationOperationKeyUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
        >['user']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['user']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
          >['user']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
          >['user']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiContentIdRestrictionByOperationOperationKeyUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['user']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
          >['user']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
          >['user']['put']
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
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
              >['user']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
              >['user']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.byOperation(params2)
          .user.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserKey() {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/user',
    'DELETE',
  ] as const
}

export function useDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
        >['user']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['user']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
          >['user']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
          >['user']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
            >['user']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
          >['user']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
          >['user']['delete']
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
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
              >['user']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
              >['user']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .restriction.byOperation(params2)
          .user.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdStateKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/{id}/state', params, keyArgs] as const
}

export function useGetWikiRestApiContentIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdStateKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.content(params).state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdStateKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.content(params).state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWikiRestApiContentIdStateKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/state', 'PUT'] as const
}

export function usePutWikiRestApiContentIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>[0]
        options: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiContentIdStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>[0]
        options: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>[0]
            options: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .state.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiContentIdStateKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/state', 'DELETE'] as const
}

export function useDeleteWikiRestApiContentIdState<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiContentIdStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['state']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .state.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiContentIdStateAvailableKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
) {
  return ['wiki', '/wiki/rest/api/content/{id}/state/available', params] as const
}

export function useGetWikiRestApiContentIdStateAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdStateAvailableKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .state.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentIdStateAvailable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentIdStateAvailableKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .state.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiContentIdVersionKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/version', 'POST'] as const
}

export function usePostWikiRestApiContentIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiContentIdVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['version']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .version.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiContentIdVersionVersionNumberKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/version/{versionNumber}', 'DELETE'] as const
}

export function useDeleteWikiRestApiContentIdVersionVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['version']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiContentIdVersionVersionNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']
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
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .content(params)
          .version(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiContentStatesKey() {
  return ['wiki', '/wiki/rest/api/content-states'] as const
}

export function useGetWikiRestApiContentStates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.wiki.rest.api)['content-states']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentStatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api['content-states'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentStates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.wiki.rest.api)['content-states']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentStatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api['content-states'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiContentbodyConvertAsyncToKey() {
  return ['wiki', '/wiki/rest/api/contentbody/convert/async/{to}', 'POST'] as const
}

export function usePostWikiRestApiContentbodyConvertAsyncTo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiContentbodyConvertAsyncToKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']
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
              ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.contentbody.convert
          .async(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiContentbodyConvertAsyncIdKey(
  params: Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0],
) {
  return ['wiki', '/wiki/rest/api/contentbody/convert/async/{id}', params] as const
}

export function useGetWikiRestApiContentbodyConvertAsyncId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentbodyConvertAsyncIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.contentbody.convert
          .async(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentbodyConvertAsyncId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentbodyConvertAsyncIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.contentbody.convert
          .async(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiContentbodyConvertAsyncBulkTasksKey(
  options: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/contentbody/convert/async/bulk/tasks', keyArgs] as const
}

export function useGetWikiRestApiContentbodyConvertAsyncBulkTasks<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentbodyConvertAsyncBulkTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiContentbodyConvertAsyncBulkTasks<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiContentbodyConvertAsyncBulkTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiContentbodyConvertAsyncBulkTasksKey() {
  return ['wiki', '/wiki/rest/api/contentbody/convert/async/bulk/tasks', 'POST'] as const
}

export function usePostWikiRestApiContentbodyConvertAsyncBulkTasks<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiContentbodyConvertAsyncBulkTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>[0]
        options?: Parameters<
          typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post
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
              typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post
            >[0]
            options?: Parameters<
              typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post(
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

export function getGetWikiRestApiLabelKey(
  options: Parameters<typeof client.wiki.rest.api.label.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/label', keyArgs] as const
}

export function useGetWikiRestApiLabel<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.label.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiLabelKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.label.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiLabel<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.label.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiLabelKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.label.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiGroupKey(
  options?: Parameters<typeof client.wiki.rest.api.group.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/group', keyArgs] as const
}

export function useGetWikiRestApiGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.group.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.group.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiGroupKey() {
  return ['wiki', '/wiki/rest/api/group', 'POST'] as const
}

export function usePostWikiRestApiGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.group.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.group.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wiki.rest.api.group.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.group.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wiki.rest.api.group.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wiki.rest.api.group.post>[0]
        options?: Parameters<typeof client.wiki.rest.api.group.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wiki.rest.api.group.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.group.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.group.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiGroupByIdKey(
  options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/group/by-id', keyArgs] as const
}

export function useGetWikiRestApiGroupById<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiGroupByIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.group['by-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiGroupById<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiGroupByIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.group['by-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWikiRestApiGroupByIdKey() {
  return ['wiki', '/wiki/rest/api/group/by-id', 'DELETE'] as const
}

export function useDeleteWikiRestApiGroupById<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.wiki.rest.api.group)['by-id']['delete']>[0]
      options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiGroupByIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.wiki.rest.api.group)['by-id']['delete']>[0]
        options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.wiki.rest.api.group)['by-id']['delete']>[0]
            options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.group['by-id'].delete(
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

export function getGetWikiRestApiGroupPickerKey(
  options: Parameters<typeof client.wiki.rest.api.group.picker.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/group/picker', keyArgs] as const
}

export function useGetWikiRestApiGroupPicker<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.group.picker.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiGroupPickerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.group.picker.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiGroupPicker<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.group.picker.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiGroupPickerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.group.picker.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiGroupGroupIdMembersByGroupIdKey(
  params: Parameters<typeof client.wiki.rest.api.group>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/group/{groupId}/membersByGroupId', params, keyArgs] as const
}

export function useGetWikiRestApiGroupGroupIdMembersByGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiGroupGroupIdMembersByGroupIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .group(params)
          .membersByGroupId.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiGroupGroupIdMembersByGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiGroupGroupIdMembersByGroupIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .group(params)
          .membersByGroupId.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiGroupUserByGroupIdKey() {
  return ['wiki', '/wiki/rest/api/group/userByGroupId', 'POST'] as const
}

export function usePostWikiRestApiGroupUserByGroupId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wiki.rest.api.group.userByGroupId.post>[0]
      options: Parameters<typeof client.wiki.rest.api.group.userByGroupId.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiGroupUserByGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wiki.rest.api.group.userByGroupId.post>[0]
        options: Parameters<typeof client.wiki.rest.api.group.userByGroupId.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wiki.rest.api.group.userByGroupId.post>[0]
            options: Parameters<typeof client.wiki.rest.api.group.userByGroupId.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.group.userByGroupId.post(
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

export function getDeleteWikiRestApiGroupUserByGroupIdKey() {
  return ['wiki', '/wiki/rest/api/group/userByGroupId', 'DELETE'] as const
}

export function useDeleteWikiRestApiGroupUserByGroupId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.wiki.rest.api.group.userByGroupId.delete>[0]
      options: Parameters<typeof client.wiki.rest.api.group.userByGroupId.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiGroupUserByGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.wiki.rest.api.group.userByGroupId.delete>[0]
        options: Parameters<typeof client.wiki.rest.api.group.userByGroupId.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.wiki.rest.api.group.userByGroupId.delete>[0]
            options: Parameters<typeof client.wiki.rest.api.group.userByGroupId.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.group.userByGroupId.delete(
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

export function getGetWikiRestApiLongtaskKey(
  options?: Parameters<typeof client.wiki.rest.api.longtask.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/longtask', keyArgs] as const
}

export function useGetWikiRestApiLongtask<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.longtask.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiLongtaskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.longtask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiLongtask<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.longtask.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiLongtaskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.longtask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiLongtaskIdKey(
  params: Parameters<typeof client.wiki.rest.api.longtask>[0],
) {
  return ['wiki', '/wiki/rest/api/longtask/{id}', params] as const
}

export function useGetWikiRestApiLongtaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.longtask>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.longtask>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiLongtaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.longtask(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiLongtaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.longtask>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.longtask>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiLongtaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.longtask(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeKey(
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/relation/{relationName}/from/{sourceType}/{sourceKey}/to/{targetType}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .relation(params)
          .from(params2)(params3)
          .to(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .relation(params)
          .from(params2)(params3)
          .to(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyKey(
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
      >
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/relation/{relationName}/from/{sourceType}/{sourceKey}/to/{targetType}/{targetKey}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function useGetWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                >['to']
              >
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
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                >['to']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .relation(params)
          .from(params2)(params3)
          .to(params4)(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                >['to']
              >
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
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                >['to']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .relation(params)
          .from(params2)(params3)
          .to(params4)(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyKey() {
  return [
    'wiki',
    '/wiki/rest/api/relation/{relationName}/from/{sourceType}/{sourceKey}/to/{targetType}/{targetKey}',
    'PUT',
  ] as const
}

export function usePutWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
          >
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                >['to']
              >
            >['put']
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
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >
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
    getPutWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                >['to']
              >
            >['put']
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
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >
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
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                  >['to']
                >
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                  >['to']
                >
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .relation(params)
          .from(params2)(params3)
          .to(params4)(params5)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyKey() {
  return [
    'wiki',
    '/wiki/rest/api/relation/{relationName}/from/{sourceType}/{sourceKey}/to/{targetType}/{targetKey}',
    'DELETE',
  ] as const
}

export function useDeleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
          >
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                >['to']
              >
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
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >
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
    getDeleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                >['to']
              >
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
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >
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
                  ReturnType<
                    ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                  >['to']
                >
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                  >['to']
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .relation(params)
          .from(params2)(params3)
          .to(params4)(params5)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeKey(
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['to']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/relation/{relationName}/to/{targetType}/{targetKey}/from/{sourceType}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['to']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .relation(params)
          .to(params2)(params3)
          .from(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['to']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .relation(params)
          .to(params2)(params3)
          .from(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiSearchKey(
  options: Parameters<typeof client.wiki.rest.api.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/search', keyArgs] as const
}

export function useGetWikiRestApiSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiSearchUserKey(
  options: Parameters<typeof client.wiki.rest.api.search.user.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/search/user', keyArgs] as const
}

export function useGetWikiRestApiSearchUser<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.search.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSearchUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.search.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSearchUser<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.search.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSearchUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.search.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiSettingsLookandfeelKey(
  options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/settings/lookandfeel', keyArgs] as const
}

export function useGetWikiRestApiSettingsLookandfeel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSettingsLookandfeelKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.settings.lookandfeel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSettingsLookandfeel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSettingsLookandfeelKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.settings.lookandfeel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWikiRestApiSettingsLookandfeelKey() {
  return ['wiki', '/wiki/rest/api/settings/lookandfeel', 'PUT'] as const
}

export function usePutWikiRestApiSettingsLookandfeel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.put>[0]
      options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiSettingsLookandfeelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.put>[0]
        options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.put>[0]
            options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.settings.lookandfeel.put(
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

export function getPostWikiRestApiSettingsLookandfeelCustomKey() {
  return ['wiki', '/wiki/rest/api/settings/lookandfeel/custom', 'POST'] as const
}

export function usePostWikiRestApiSettingsLookandfeelCustom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiSettingsLookandfeelCustomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>[0]
        options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.settings.lookandfeel.custom.post(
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

export function getDeleteWikiRestApiSettingsLookandfeelCustomKey() {
  return ['wiki', '/wiki/rest/api/settings/lookandfeel/custom', 'DELETE'] as const
}

export function useDeleteWikiRestApiSettingsLookandfeelCustom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>[0]
      options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiSettingsLookandfeelCustomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>[0]
        options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>[0]
            options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.settings.lookandfeel.custom.delete(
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

export function getGetWikiRestApiSettingsSystemInfoKey() {
  return ['wiki', '/wiki/rest/api/settings/systemInfo'] as const
}

export function useGetWikiRestApiSettingsSystemInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.settings.systemInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSettingsSystemInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.settings.systemInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSettingsSystemInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.settings.systemInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSettingsSystemInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.settings.systemInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiSettingsThemeKey(
  options?: Parameters<typeof client.wiki.rest.api.settings.theme.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/settings/theme', keyArgs] as const
}

export function useGetWikiRestApiSettingsTheme<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.settings.theme.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSettingsThemeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.settings.theme.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSettingsTheme<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.settings.theme.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSettingsThemeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.settings.theme.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiSettingsThemeSelectedKey() {
  return ['wiki', '/wiki/rest/api/settings/theme/selected'] as const
}

export function useGetWikiRestApiSettingsThemeSelected<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.settings.theme.selected.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSettingsThemeSelectedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.wiki.rest.api.settings.theme.selected.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSettingsThemeSelected<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.settings.theme.selected.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSettingsThemeSelectedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.wiki.rest.api.settings.theme.selected.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiSettingsThemeThemeKeyKey(
  params: Parameters<typeof client.wiki.rest.api.settings.theme>[0],
) {
  return ['wiki', '/wiki/rest/api/settings/theme/{themeKey}', params] as const
}

export function useGetWikiRestApiSettingsThemeThemeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.settings.theme>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSettingsThemeThemeKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.settings.theme(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSettingsThemeThemeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.settings.theme>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSettingsThemeThemeKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.settings.theme(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiSpaceKey() {
  return ['wiki', '/wiki/rest/api/space', 'POST'] as const
}

export function usePostWikiRestApiSpace<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.space.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.space.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wiki.rest.api.space.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.space.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiSpaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wiki.rest.api.space.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wiki.rest.api.space.post>[0]
        options?: Parameters<typeof client.wiki.rest.api.space.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wiki.rest.api.space.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.space.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.space.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWikiRestApiSpacePrivateKey() {
  return ['wiki', '/wiki/rest/api/space/_private', 'POST'] as const
}

export function usePostWikiRestApiSpacePrivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.space._private.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.space._private.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wiki.rest.api.space._private.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.space._private.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiSpacePrivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.space._private.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wiki.rest.api.space._private.post>[0]
        options?: Parameters<typeof client.wiki.rest.api.space._private.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wiki.rest.api.space._private.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.space._private.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.space._private.post(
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

export function getPutWikiRestApiSpaceSpaceKeyKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}', 'PUT'] as const
}

export function usePutWikiRestApiSpaceSpaceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['put']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiSpaceSpaceKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['put']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['put']>[0]
            options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.space(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiSpaceSpaceKeyKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}', 'DELETE'] as const
}

export function useDeleteWikiRestApiSpaceSpaceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiSpaceSpaceKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .space(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWikiRestApiSpaceSpaceKeyPermissionKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/permission', 'POST'] as const
}

export function usePostWikiRestApiSpaceSpaceKeyPermission<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiSpaceSpaceKeyPermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.space>['permission']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .space(params)
          .permission.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWikiRestApiSpaceSpaceKeyPermissionCustomContentKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/permission/custom-content', 'POST'] as const
}

export function usePostWikiRestApiSpaceSpaceKeyPermissionCustomContent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiSpaceSpaceKeyPermissionCustomContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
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
              ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .space(params)
          .permission['custom-content'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiSpaceSpaceKeyPermissionIdKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/permission/{id}', 'DELETE'] as const
}

export function useDeleteWikiRestApiSpaceSpaceKeyPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.space>['permission']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiSpaceSpaceKeyPermissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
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
              ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .space(params)
          .permission(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiSpaceSpaceKeySettingsKey(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
) {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/settings', params] as const
}

export function useGetWikiRestApiSpaceSpaceKeySettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeySettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.space(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSpaceSpaceKeySettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeySettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.space(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWikiRestApiSpaceSpaceKeySettingsKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/settings', 'PUT'] as const
}

export function usePutWikiRestApiSpaceSpaceKeySettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiSpaceSpaceKeySettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.space>['settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .space(params)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiSpaceSpaceKeyStateKey(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
) {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/state', params] as const
}

export function useGetWikiRestApiSpaceSpaceKeyState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeyStateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.space(params).state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSpaceSpaceKeyState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeyStateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.space(params).state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiSpaceSpaceKeyStateSettingsKey(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
) {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/state/settings', params] as const
}

export function useGetWikiRestApiSpaceSpaceKeyStateSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeyStateSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .space(params)
          .state.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSpaceSpaceKeyStateSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeyStateSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .space(params)
          .state.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiSpaceSpaceKeyStateContentKey(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/state/content', params, keyArgs] as const
}

export function useGetWikiRestApiSpaceSpaceKeyStateContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeyStateContentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .space(params)
          .state.content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSpaceSpaceKeyStateContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeyStateContentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .space(params)
          .state.content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiSpaceSpaceKeyThemeKey(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
) {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/theme', params] as const
}

export function useGetWikiRestApiSpaceSpaceKeyTheme<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeyThemeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.space(params).theme.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSpaceSpaceKeyTheme<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeyThemeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.space(params).theme.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWikiRestApiSpaceSpaceKeyThemeKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/theme', 'PUT'] as const
}

export function usePutWikiRestApiSpaceSpaceKeyTheme<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiSpaceSpaceKeyThemeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>[0]
            options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .space(params)
          .theme.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiSpaceSpaceKeyThemeKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/theme', 'DELETE'] as const
}

export function useDeleteWikiRestApiSpaceSpaceKeyTheme<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiSpaceSpaceKeyThemeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .space(params)
          .theme.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiSpaceSpaceKeyWatchKey(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/watch', params, keyArgs] as const
}

export function useGetWikiRestApiSpaceSpaceKeyWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeyWatchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.space(params).watch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSpaceSpaceKeyWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeyWatchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.space(params).watch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiSpaceSpaceKeyLabelKey(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/label', params, keyArgs] as const
}

export function useGetWikiRestApiSpaceSpaceKeyLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeyLabelKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.space(params).label.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiSpaceSpaceKeyLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiSpaceSpaceKeyLabelKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.space(params).label.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiSpaceSpaceKeyLabelKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/label', 'POST'] as const
}

export function usePostWikiRestApiSpaceSpaceKeyLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiSpaceSpaceKeyLabelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .space(params)
          .label.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiSpaceSpaceKeyLabelKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/label', 'DELETE'] as const
}

export function useDeleteWikiRestApiSpaceSpaceKeyLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>[0]
        options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiSpaceSpaceKeyLabelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>[0]
        options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>[0]
            options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .space(params)
          .label.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutWikiRestApiTemplateKey() {
  return ['wiki', '/wiki/rest/api/template', 'PUT'] as const
}

export function usePutWikiRestApiTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.template.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.template.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wiki.rest.api.template.put>[0]
      options?: Parameters<typeof client.wiki.rest.api.template.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.template.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wiki.rest.api.template.put>[0]
        options?: Parameters<typeof client.wiki.rest.api.template.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wiki.rest.api.template.put>[0]
            options?: Parameters<typeof client.wiki.rest.api.template.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.template.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWikiRestApiTemplateKey() {
  return ['wiki', '/wiki/rest/api/template', 'POST'] as const
}

export function usePostWikiRestApiTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.template.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.template.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wiki.rest.api.template.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.template.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.template.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wiki.rest.api.template.post>[0]
        options?: Parameters<typeof client.wiki.rest.api.template.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wiki.rest.api.template.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.template.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.template.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiTemplateBlueprintKey(
  options?: Parameters<typeof client.wiki.rest.api.template.blueprint.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/template/blueprint', keyArgs] as const
}

export function useGetWikiRestApiTemplateBlueprint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.template.blueprint.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiTemplateBlueprintKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.template.blueprint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiTemplateBlueprint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.template.blueprint.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiTemplateBlueprintKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.template.blueprint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiTemplatePageKey(
  options?: Parameters<typeof client.wiki.rest.api.template.page.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/template/page', keyArgs] as const
}

export function useGetWikiRestApiTemplatePage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.template.page.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiTemplatePageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.template.page.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiTemplatePage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.template.page.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiTemplatePageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.template.page.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiTemplateContentTemplateIdKey(
  params: Parameters<typeof client.wiki.rest.api.template>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/template/{contentTemplateId}', params, keyArgs] as const
}

export function useGetWikiRestApiTemplateContentTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiTemplateContentTemplateIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiTemplateContentTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiTemplateContentTemplateIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWikiRestApiTemplateContentTemplateIdKey() {
  return ['wiki', '/wiki/rest/api/template/{contentTemplateId}', 'DELETE'] as const
}

export function useDeleteWikiRestApiTemplateContentTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiTemplateContentTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .template(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiUserKey(
  options: Parameters<typeof client.wiki.rest.api.user.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user', keyArgs] as const
}

export function useGetWikiRestApiUser<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiUser<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiUserAnonymousKey(
  options?: Parameters<typeof client.wiki.rest.api.user.anonymous.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/anonymous', keyArgs] as const
}

export function useGetWikiRestApiUserAnonymous<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.user.anonymous.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserAnonymousKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.anonymous.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiUserAnonymous<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.user.anonymous.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserAnonymousKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.anonymous.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiUserCurrentKey(
  options?: Parameters<typeof client.wiki.rest.api.user.current.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/current', keyArgs] as const
}

export function useGetWikiRestApiUserCurrent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.user.current.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserCurrentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiUserCurrent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wiki.rest.api.user.current.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserCurrentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiUserMemberofKey(
  options: Parameters<typeof client.wiki.rest.api.user.memberof.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/memberof', keyArgs] as const
}

export function useGetWikiRestApiUserMemberof<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.user.memberof.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserMemberofKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.memberof.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiUserMemberof<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.user.memberof.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserMemberofKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.memberof.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiUserBulkKey(
  options: Parameters<typeof client.wiki.rest.api.user.bulk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/bulk', keyArgs] as const
}

export function useGetWikiRestApiUserBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.user.bulk.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserBulkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.bulk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiUserBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.user.bulk.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserBulkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.bulk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiUserWatchContentContentIdKey(
  params: Parameters<typeof client.wiki.rest.api.user.watch.content>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/watch/content/{contentId}', params, keyArgs] as const
}

export function useGetWikiRestApiUserWatchContentContentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserWatchContentContentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .content(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiUserWatchContentContentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserWatchContentContentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .content(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiUserWatchContentContentIdKey() {
  return ['wiki', '/wiki/rest/api/user/watch/content/{contentId}', 'POST'] as const
}

export function usePostWikiRestApiUserWatchContentContentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiUserWatchContentContentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .content(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiUserWatchContentContentIdKey() {
  return ['wiki', '/wiki/rest/api/user/watch/content/{contentId}', 'DELETE'] as const
}

export function useDeleteWikiRestApiUserWatchContentContentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.content>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>[0]
        options: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiUserWatchContentContentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>[0]
        options: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>[1]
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
              ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .content(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiUserWatchLabelLabelNameKey(
  params: Parameters<typeof client.wiki.rest.api.user.watch.label>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/watch/label/{labelName}', params, keyArgs] as const
}

export function useGetWikiRestApiUserWatchLabelLabelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.label>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserWatchLabelLabelNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .label(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiUserWatchLabelLabelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.label>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserWatchLabelLabelNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .label(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiUserWatchLabelLabelNameKey() {
  return ['wiki', '/wiki/rest/api/user/watch/label/{labelName}', 'POST'] as const
}

export function usePostWikiRestApiUserWatchLabelLabelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.label>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>[0]
        options: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiUserWatchLabelLabelNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>[0]
        options: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>[0]
            options: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .label(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiUserWatchLabelLabelNameKey() {
  return ['wiki', '/wiki/rest/api/user/watch/label/{labelName}', 'DELETE'] as const
}

export function useDeleteWikiRestApiUserWatchLabelLabelName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.label>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiUserWatchLabelLabelNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .label(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiUserWatchSpaceSpaceKeyKey(
  params: Parameters<typeof client.wiki.rest.api.user.watch.space>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/watch/space/{spaceKey}', params, keyArgs] as const
}

export function useGetWikiRestApiUserWatchSpaceSpaceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserWatchSpaceSpaceKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .space(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiUserWatchSpaceSpaceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.space>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserWatchSpaceSpaceKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .space(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestApiUserWatchSpaceSpaceKeyKey() {
  return ['wiki', '/wiki/rest/api/user/watch/space/{spaceKey}', 'POST'] as const
}

export function usePostWikiRestApiUserWatchSpaceSpaceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.space>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>[0]
        options: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiUserWatchSpaceSpaceKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>[0]
        options: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>[0]
            options: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .space(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiUserWatchSpaceSpaceKeyKey() {
  return ['wiki', '/wiki/rest/api/user/watch/space/{spaceKey}', 'DELETE'] as const
}

export function useDeleteWikiRestApiUserWatchSpaceSpaceKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.space>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiUserWatchSpaceSpaceKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .space(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiUserEmailKey(
  options: Parameters<typeof client.wiki.rest.api.user.email.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/email', keyArgs] as const
}

export function useGetWikiRestApiUserEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.user.email.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiUserEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.user.email.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiUserEmailBulkKey(
  options: Parameters<typeof client.wiki.rest.api.user.email.bulk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/email/bulk', keyArgs] as const
}

export function useGetWikiRestApiUserEmailBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.user.email.bulk.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserEmailBulkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.email.bulk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiUserEmailBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.wiki.rest.api.user.email.bulk.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserEmailBulkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user.email.bulk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestAtlassianConnect1AppModuleDynamicKey() {
  return ['wiki', '/wiki/rest/atlassian-connect/1/app/module/dynamic'] as const
}

export function useGetWikiRestAtlassianConnect1AppModuleDynamic<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestAtlassianConnect1AppModuleDynamicKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.wiki.rest['atlassian-connect']['1'].app.module.dynamic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestAtlassianConnect1AppModuleDynamic<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestAtlassianConnect1AppModuleDynamicKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.wiki.rest['atlassian-connect']['1'].app.module.dynamic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWikiRestAtlassianConnect1AppModuleDynamicKey() {
  return ['wiki', '/wiki/rest/atlassian-connect/1/app/module/dynamic', 'POST'] as const
}

export function usePostWikiRestAtlassianConnect1AppModuleDynamic<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
      >[0]
      options?: Parameters<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestAtlassianConnect1AppModuleDynamicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
        >[0]
        options?: Parameters<
          (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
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
              (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
            >[0]
            options?: Parameters<
              (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest['atlassian-connect'][
          '1'
        ].app.module.dynamic.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestAtlassianConnect1AppModuleDynamicKey() {
  return ['wiki', '/wiki/rest/atlassian-connect/1/app/module/dynamic', 'DELETE'] as const
}

export function useDeleteWikiRestAtlassianConnect1AppModuleDynamic<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
      >[0]
      options: Parameters<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestAtlassianConnect1AppModuleDynamicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
        >[0]
        options: Parameters<
          (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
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
              (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
            >[0]
            options: Parameters<
              (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest['atlassian-connect'][
          '1'
        ].app.module.dynamic.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWikiRestApiAnalyticsContentContentIdViewsKey(
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/analytics/content/{contentId}/views', params, keyArgs] as const
}

export function useGetWikiRestApiAnalyticsContentContentIdViews<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiAnalyticsContentContentIdViewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.analytics
          .content(params)
          .views.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiAnalyticsContentContentIdViews<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiAnalyticsContentContentIdViewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.analytics
          .content(params)
          .views.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiAnalyticsContentContentIdViewersKey(
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/analytics/content/{contentId}/viewers', params, keyArgs] as const
}

export function useGetWikiRestApiAnalyticsContentContentIdViewers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiAnalyticsContentContentIdViewersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.analytics
          .content(params)
          .viewers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiAnalyticsContentContentIdViewers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiAnalyticsContentContentIdViewersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.analytics
          .content(params)
          .viewers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiUserUserIdPropertyKey(
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/{userId}/property', params, keyArgs] as const
}

export function useGetWikiRestApiUserUserIdProperty<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserUserIdPropertyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user(params).property.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiUserUserIdProperty<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserUserIdPropertyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api.user(params).property.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWikiRestApiUserUserIdPropertyKeyKey(
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
) {
  return ['wiki', '/wiki/rest/api/user/{userId}/property/{key}', params, params2] as const
}

export function useGetWikiRestApiUserUserIdPropertyKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserUserIdPropertyKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .user(params)
          .property(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWikiRestApiUserUserIdPropertyKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWikiRestApiUserUserIdPropertyKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wiki.rest.api
          .user(params)
          .property(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWikiRestApiUserUserIdPropertyKeyKey() {
  return ['wiki', '/wiki/rest/api/user/{userId}/property/{key}', 'PUT'] as const
}

export function usePutWikiRestApiUserUserIdPropertyKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWikiRestApiUserUserIdPropertyKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']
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
              ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .user(params)
          .property(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWikiRestApiUserUserIdPropertyKeyKey() {
  return ['wiki', '/wiki/rest/api/user/{userId}/property/{key}', 'POST'] as const
}

export function usePostWikiRestApiUserUserIdPropertyKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWikiRestApiUserUserIdPropertyKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']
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
              ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .user(params)
          .property(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWikiRestApiUserUserIdPropertyKeyKey() {
  return ['wiki', '/wiki/rest/api/user/{userId}/property/{key}', 'DELETE'] as const
}

export function useDeleteWikiRestApiUserUserIdPropertyKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWikiRestApiUserUserIdPropertyKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']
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
              ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wiki.rest.api
          .user(params)
          .property(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
