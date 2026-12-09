import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCmsKey() {
  return ['cms'] as const
}

export function getGetCmsHubdb202609TablesKey(
  options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables', keyArgs] as const
}

export function useGetCmsHubdb202609Tables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09'].tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsHubdb202609Tables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09'].tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesKey() {
  return ['cms', '/cms/hubdb/2026-09/tables', 'POST'] as const
}

export function usePostCmsHubdb202609Tables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['post']>[0]
      options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['post']>[0]
        options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['post']>[0]
            options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09'].tables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsHubdb202609TablesDraftKey(
  options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/draft', keyArgs] as const
}

export function useGetCmsHubdb202609TablesDraft<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesDraftKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09'].tables.draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsHubdb202609TablesDraft<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesDraftKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']['draft']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09'].tables.draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsHubdb202609TablesTableIdOrNameKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}', params, keyArgs] as const
}

export function useGetCmsHubdb202609TablesTableIdOrName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09'].tables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsHubdb202609TablesTableIdOrName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09'].tables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCmsHubdb202609TablesTableIdOrNameKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}', 'DELETE'] as const
}

export function useDeleteCmsHubdb202609TablesTableIdOrName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCmsHubdb202609TablesTableIdOrNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']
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
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsHubdb202609TablesTableIdOrNameDraftKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft', params, keyArgs] as const
}

export function useGetCmsHubdb202609TablesTableIdOrNameDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameDraftKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsHubdb202609TablesTableIdOrNameDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameDraftKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCmsHubdb202609TablesTableIdOrNameDraftKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft', 'PATCH'] as const
}

export function usePatchCmsHubdb202609TablesTableIdOrNameDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCmsHubdb202609TablesTableIdOrNameDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']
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
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .draft.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameDraftCloneKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/clone', 'POST'] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameDraftClone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameDraftCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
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
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['clone']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .draft.clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsHubdb202609TablesTableIdOrNameDraftExportKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/export', params, keyArgs] as const
}

export function useGetCmsHubdb202609TablesTableIdOrNameDraftExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameDraftExportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .draft.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsHubdb202609TablesTableIdOrNameDraftExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameDraftExportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['export']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .draft.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameDraftImportKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/import', 'POST'] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameDraftImport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameDraftImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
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
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['import']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .draft.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameDraftPublishKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/publish', 'POST'] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameDraftPublish<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameDraftPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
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
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['publish']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .draft.publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameDraftResetKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/reset', 'POST'] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameDraftReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameDraftResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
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
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['draft']['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .draft.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsHubdb202609TablesTableIdOrNameExportKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/export', params, keyArgs] as const
}

export function useGetCmsHubdb202609TablesTableIdOrNameExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameExportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsHubdb202609TablesTableIdOrNameExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameExportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['export']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsHubdb202609TablesTableIdOrNameRowsKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows', params, keyArgs] as const
}

export function useGetCmsHubdb202609TablesTableIdOrNameRows<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameRowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsHubdb202609TablesTableIdOrNameRows<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameRowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows', 'POST'] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameRows<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameRowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']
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
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsBatchReadKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/batch/read', 'POST'] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['batch']['read']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['batch']['read']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['batch']['read']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameRowsBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['batch']['read']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['batch']['read']['post']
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
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['batch']['read']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows.batch.read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsHubdb202609TablesTableIdOrNameRowsDraftKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft', params, keyArgs] as const
}

export function useGetCmsHubdb202609TablesTableIdOrNameRowsDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameRowsDraftKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows.draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsHubdb202609TablesTableIdOrNameRowsDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameRowsDraftKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']['draft']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows.draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/clone',
    'POST',
  ] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchClone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['clone']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['clone']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['clone']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['clone']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['clone']['post']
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
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['clone']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows.draft.batch.clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/create',
    'POST',
  ] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['create']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['create']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['create']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['create']['post']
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
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['create']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows.draft.batch.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgeKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/purge',
    'POST',
  ] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurge<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['purge']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['purge']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['purge']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['purge']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['purge']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['purge']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['purge']['post']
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
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['purge']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['purge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows.draft.batch.purge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/read', 'POST'] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['read']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['read']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['read']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['read']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['read']['post']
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
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['read']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows.draft.batch.read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/replace',
    'POST',
  ] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['replace']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['replace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['replace']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['replace']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['replace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['replace']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['replace']['post']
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
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['replace']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['replace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows.draft.batch.replace.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/update',
    'POST',
  ] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.hubdb)['2026-09']['tables']
        >['rows']['draft']['batch']['update']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['update']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.hubdb)['2026-09']['tables']
            >['rows']['draft']['batch']['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.hubdb)['2026-09']['tables']
          >['rows']['draft']['batch']['update']['post']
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
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['update']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.cms.hubdb)['2026-09']['tables']
              >['rows']['draft']['batch']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows.draft.batch.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsHubdb202609TablesTableIdOrNameRowsRowIdKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCmsHubdb202609TablesTableIdOrNameRowsRowId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameRowsRowIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsHubdb202609TablesTableIdOrNameRowsRowId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameRowsRowIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftKey(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['draft']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['draft']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows(params2)
          .draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>['draft']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows(params2)
          .draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft', 'PUT'] as const
}

export function usePutCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['put']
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
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows(params2)
          .draft.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft', 'DELETE'] as const
}

export function useDeleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['delete']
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
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows(params2)
          .draft.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft', 'PATCH'] as const
}

export function usePatchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['patch']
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
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows(params2)
          .draft.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft/clone',
    'POST',
  ] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftClone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
        >['draft']['clone']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['clone']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['clone']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
            >['draft']['clone']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
          >['draft']['clone']['post']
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
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['rows']
              >['draft']['clone']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .rows(params2)
          .draft.clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsHubdb202609TablesTableIdOrNameUnpublishKey() {
  return ['cms', '/cms/hubdb/2026-09/tables/{tableIdOrName}/unpublish', 'POST'] as const
}

export function usePostCmsHubdb202609TablesTableIdOrNameUnpublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsHubdb202609TablesTableIdOrNameUnpublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']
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
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['unpublish']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .unpublish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdKey() {
  return [
    'cms',
    '/cms/hubdb/2026-09/tables/{tableIdOrName}/versions/{versionId}',
    'DELETE',
  ] as const
}

export function useDeleteCmsHubdb202609TablesTableIdOrNameVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.hubdb)['2026-09']['tables']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']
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
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']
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
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']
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
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.hubdb)['2026-09']['tables']>['versions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.hubdb['2026-09']
          .tables(params)
          .versions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
