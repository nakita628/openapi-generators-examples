import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getWikiKey() {
  return ['wiki'] as const
}

export function getWikiRestApiAuditQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.audit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/audit', keyArgs] as const
}

export function getWikiRestApiAuditQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.audit.get>[0],
) {
  return {
    queryKey: getWikiRestApiAuditQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.audit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiAudit<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiAuditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.audit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiAuditQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.audit.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiAuditMutationKey() {
  return ['wiki', '/wiki/rest/api/audit', 'POST'] as const
}

export function getPostWikiRestApiAuditMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.audit.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.audit.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wiki.rest.api.audit.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.audit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiAuditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.audit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiAudit<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.audit.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.audit.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wiki.rest.api.audit.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.audit.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiAuditMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiAuditExportQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.audit.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/audit/export', keyArgs] as const
}

export function getWikiRestApiAuditExportQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.audit.export.get>[0],
) {
  return {
    queryKey: getWikiRestApiAuditExportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.audit.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiAuditExport<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiAuditExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.audit.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiAuditExportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.audit.export.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiAuditRetentionQueryKey() {
  return ['wiki', '/wiki/rest/api/audit/retention'] as const
}

export function getWikiRestApiAuditRetentionQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.audit.retention.get>[0],
) {
  return {
    queryKey: getWikiRestApiAuditRetentionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.audit.retention.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiAuditRetention<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiAuditRetentionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.audit.retention.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiAuditRetentionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.audit.retention.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWikiRestApiAuditRetentionMutationKey() {
  return ['wiki', '/wiki/rest/api/audit/retention', 'PUT'] as const
}

export function getPutWikiRestApiAuditRetentionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wiki.rest.api.audit.retention.put>[0]
      options?: Parameters<typeof client.wiki.rest.api.audit.retention.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiAuditRetentionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.audit.retention.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWikiRestApiAuditRetention<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wiki.rest.api.audit.retention.put>[0]
            options?: Parameters<typeof client.wiki.rest.api.audit.retention.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWikiRestApiAuditRetentionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiAuditSinceQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.audit.since.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/audit/since', keyArgs] as const
}

export function getWikiRestApiAuditSinceQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.audit.since.get>[0],
) {
  return {
    queryKey: getWikiRestApiAuditSinceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.audit.since.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiAuditSince<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiAuditSinceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.audit.since.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiAuditSinceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.audit.since.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiContentArchiveMutationKey() {
  return ['wiki', '/wiki/rest/api/content/archive', 'POST'] as const
}

export function getPostWikiRestApiContentArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.content.archive.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.content.archive.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wiki.rest.api.content.archive.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.content.archive.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiContentArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.content.archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiContentArchive<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.content.archive.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.content.archive.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wiki.rest.api.content.archive.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.content.archive.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiContentArchiveMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutWikiRestApiContentBlueprintInstanceDraftIdMutationKey() {
  return ['wiki', '/wiki/rest/api/content/blueprint/instance/{draftId}', 'PUT'] as const
}

export function getPutWikiRestApiContentBlueprintInstanceDraftIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content.blueprint.instance>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiContentBlueprintInstanceDraftIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.content.blueprint
        .instance(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWikiRestApiContentBlueprintInstanceDraftId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content.blueprint.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWikiRestApiContentBlueprintInstanceDraftIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWikiRestApiContentBlueprintInstanceDraftIdMutationKey() {
  return ['wiki', '/wiki/rest/api/content/blueprint/instance/{draftId}', 'POST'] as const
}

export function getPostWikiRestApiContentBlueprintInstanceDraftIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content.blueprint.instance>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiContentBlueprintInstanceDraftIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.content.blueprint
        .instance(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiContentBlueprintInstanceDraftId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content.blueprint.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content.blueprint.instance>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiContentBlueprintInstanceDraftIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiContentSearchQueryKey(
  options: Parameters<typeof client.wiki.rest.api.content.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/search', keyArgs] as const
}

export function getWikiRestApiContentSearchQueryOptions(
  options: Parameters<typeof client.wiki.rest.api.content.search.get>[0],
) {
  return {
    queryKey: getWikiRestApiContentSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.content.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiContentSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.content.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiContentSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.content.search.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiContentIdPageTreeMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/pageTree', 'DELETE'] as const
}

export function getDeleteWikiRestApiContentIdPageTreeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiContentIdPageTreeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .pageTree.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiContentIdPageTree<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['pageTree']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiContentIdPageTreeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutWikiRestApiContentPageIdMovePositionTargetIdMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{pageId}/move/{position}/{targetId}', 'PUT'] as const
}

export function getPutWikiRestApiContentPageIdMovePositionTargetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wiki.rest.api.content>['move']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiContentPageIdMovePositionTargetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .move(toValue(params2))(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wiki.rest.api.content>['move']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWikiRestApiContentPageIdMovePositionTargetIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutWikiRestApiContentIdChildAttachmentMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/child/attachment', 'PUT'] as const
}

export function getPutWikiRestApiContentIdChildAttachmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiContentIdChildAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .child.attachment.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWikiRestApiContentIdChildAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWikiRestApiContentIdChildAttachmentMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWikiRestApiContentIdChildAttachmentMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/child/attachment', 'POST'] as const
}

export function getPostWikiRestApiContentIdChildAttachmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiContentIdChildAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .child.attachment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiContentIdChildAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiContentIdChildAttachmentMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutWikiRestApiContentIdChildAttachmentAttachmentIdMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/child/attachment/{attachmentId}', 'PUT'] as const
}

export function getPutWikiRestApiContentIdChildAttachmentAttachmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiContentIdChildAttachmentAttachmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .child.attachment(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWikiRestApiContentIdChildAttachmentAttachmentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWikiRestApiContentIdChildAttachmentAttachmentIdDataMutationKey() {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/child/attachment/{attachmentId}/data',
    'POST',
  ] as const
}

export function getPostWikiRestApiContentIdChildAttachmentAttachmentIdDataMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiContentIdChildAttachmentAttachmentIdDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .child.attachment(toValue(params2))
        .data.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostWikiRestApiContentIdChildAttachmentAttachmentIdDataMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
    >['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .child.attachment(toValue(params2))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdChildAttachmentAttachmentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
        >['download']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
      >['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .child.attachment(toValue(params2))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdDescendantQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/{id}/descendant', toValue(params), keyArgs] as const
}

export function getWikiRestApiContentIdDescendantQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiContentIdDescendantQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .descendant.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdDescendant<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiContentIdDescendantQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiContentIdDescendantQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .descendant.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdDescendantTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/descendant/{type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWikiRestApiContentIdDescendantTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiContentIdDescendantTypeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .descendant(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdDescendantType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiContentIdDescendantTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiContentIdDescendantTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .descendant(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdHistoryVersionMacroIdMacroIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >[0]
  >,
) {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/history/{version}/macro/id/{macroId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getWikiRestApiContentIdHistoryVersionMacroIdMacroIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiContentIdHistoryVersionMacroIdMacroIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .history(toValue(params2))
        .macro.id(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdHistoryVersionMacroIdMacroId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.wiki.rest.api.content>['history']
                  >['macro']['id']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.wiki.rest.api.content>['history']
                  >['macro']['id']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiContentIdHistoryVersionMacroIdMacroIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiContentIdHistoryVersionMacroIdMacroIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .history(toValue(params2))
          .macro.id(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
      >['convert']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
      >['convert']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
      >['convert']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .history(toValue(params2))
        .macro.id(toValue(params3))
        .convert(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
          >['convert']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
      >['convert']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
        >['convert']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .history(toValue(params2))
          .macro.id(toValue(params3))
          .convert(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
      >['convert']['async']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
      >['convert']['async']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
      >['convert']['async']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .history(toValue(params2))
        .macro.id(toValue(params3))
        .convert.async(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
          >['convert']['async']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
      >['convert']['async']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
        >['convert']['async']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .history(toValue(params2))
          .macro.id(toValue(params3))
          .convert.async(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiContentIdLabelMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/label', 'POST'] as const
}

export function getPostWikiRestApiContentIdLabelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiContentIdLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .label.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiContentIdLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['label']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiContentIdLabelMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiContentIdLabelMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/label', 'DELETE'] as const
}

export function getDeleteWikiRestApiContentIdLabelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>[0]
      options: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiContentIdLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .label.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiContentIdLabel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['label']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiContentIdLabelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiContentIdLabelLabelMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/label/{label}', 'DELETE'] as const
}

export function getDeleteWikiRestApiContentIdLabelLabelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiContentIdLabelLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .label(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiContentIdLabelLabel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['label']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiContentIdLabelLabelMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdNotificationChildCreatedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/notification/child-created',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWikiRestApiContentIdNotificationChildCreatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiContentIdNotificationChildCreatedQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .notification['child-created'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdNotificationChildCreated<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.wiki.rest.api.content
                >['notification']['child-created']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.wiki.rest.api.content
                >['notification']['child-created']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiContentIdNotificationChildCreatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiContentIdNotificationChildCreatedQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .notification['child-created'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdNotificationCreatedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/notification/created',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWikiRestApiContentIdNotificationCreatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiContentIdNotificationCreatedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .notification.created.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdNotificationCreated<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiContentIdNotificationCreatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiContentIdNotificationCreatedQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .notification.created.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiContentIdPagehierarchyCopyMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/pagehierarchy/copy', 'POST'] as const
}

export function getPostWikiRestApiContentIdPagehierarchyCopyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiContentIdPagehierarchyCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .pagehierarchy.copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiContentIdPagehierarchyCopy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['pagehierarchy']['copy']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiContentIdPagehierarchyCopyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWikiRestApiContentIdCopyMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/copy', 'POST'] as const
}

export function getPostWikiRestApiContentIdCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiContentIdCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiContentIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['copy']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiContentIdCopyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWikiRestApiContentIdPermissionCheckMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/permission/check', 'POST'] as const
}

export function getPostWikiRestApiContentIdPermissionCheckMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiContentIdPermissionCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .permission.check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiContentIdPermissionCheck<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['permission']['check']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiContentIdPermissionCheckMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdRestrictionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/{id}/restriction', toValue(params), keyArgs] as const
}

export function getWikiRestApiContentIdRestrictionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiContentIdRestrictionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .restriction.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdRestriction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiContentIdRestrictionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiContentIdRestrictionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .restriction.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWikiRestApiContentIdRestrictionMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/restriction', 'PUT'] as const
}

export function getPutWikiRestApiContentIdRestrictionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiContentIdRestrictionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .restriction.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWikiRestApiContentIdRestriction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWikiRestApiContentIdRestrictionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWikiRestApiContentIdRestrictionMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/restriction', 'POST'] as const
}

export function getPostWikiRestApiContentIdRestrictionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiContentIdRestrictionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .restriction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiContentIdRestriction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiContentIdRestrictionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiContentIdRestrictionMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/restriction', 'DELETE'] as const
}

export function getDeleteWikiRestApiContentIdRestrictionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiContentIdRestrictionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .restriction.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiContentIdRestriction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['restriction']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiContentIdRestrictionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdRestrictionByOperationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWikiRestApiContentIdRestrictionByOperationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiContentIdRestrictionByOperationQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .restriction.byOperation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdRestrictionByOperation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiContentIdRestrictionByOperationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiContentIdRestrictionByOperationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .restriction.byOperation.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdRestrictionByOperationOperationKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWikiRestApiContentIdRestrictionByOperationOperationKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiContentIdRestrictionByOperationOperationKeyQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .restriction.byOperation(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdRestrictionByOperationOperationKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getWikiRestApiContentIdRestrictionByOperationOperationKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiContentIdRestrictionByOperationOperationKeyQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .restriction.byOperation(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['byGroupId']
    >[0]
  >,
) {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/byGroupId/{groupId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['byGroupId']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['byGroupId']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .restriction.byOperation(toValue(params2))
        .byGroupId(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['byGroupId']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
        >['byGroupId']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .restriction.byOperation(toValue(params2))
          .byGroupId(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdMutationKey() {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/byGroupId/{groupId}',
    'PUT',
  ] as const
}

export function getPutWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['byGroupId']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .restriction.byOperation(toValue(params2))
        .byGroupId(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['byGroupId']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdMutationKey() {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/byGroupId/{groupId}',
    'DELETE',
  ] as const
}

export function getDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['byGroupId']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .restriction.byOperation(toValue(params2))
        .byGroupId(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['byGroupId']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdRestrictionByOperationOperationKeyUserQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWikiRestApiContentIdRestrictionByOperationOperationKeyUserQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
    >['user']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiContentIdRestrictionByOperationOperationKeyUserQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .restriction.byOperation(toValue(params2))
        .user.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdRestrictionByOperationOperationKeyUser<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
        >['user']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getWikiRestApiContentIdRestrictionByOperationOperationKeyUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['user']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiContentIdRestrictionByOperationOperationKeyUserQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .restriction.byOperation(toValue(params2))
          .user.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWikiRestApiContentIdRestrictionByOperationOperationKeyUserMutationKey() {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/user',
    'PUT',
  ] as const
}

export function getPutWikiRestApiContentIdRestrictionByOperationOperationKeyUserMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiContentIdRestrictionByOperationOperationKeyUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .restriction.byOperation(toValue(params2))
        .user.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutWikiRestApiContentIdRestrictionByOperationOperationKeyUserMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserMutationKey() {
  return [
    'wiki',
    '/wiki/rest/api/content/{id}/restriction/byOperation/{operationKey}/user',
    'DELETE',
  ] as const
}

export function getDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .restriction.byOperation(toValue(params2))
        .user.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteWikiRestApiContentIdRestrictionByOperationOperationKeyUserMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdStateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/{id}/state', toValue(params), keyArgs] as const
}

export function getWikiRestApiContentIdStateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiContentIdStateQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .state.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiContentIdStateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiContentIdStateQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .state.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWikiRestApiContentIdStateMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/state', 'PUT'] as const
}

export function getPutWikiRestApiContentIdStateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>[0]
      options: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiContentIdStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWikiRestApiContentIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>[0]
            options: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWikiRestApiContentIdStateMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiContentIdStateMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/state', 'DELETE'] as const
}

export function getDeleteWikiRestApiContentIdStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiContentIdStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .state.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiContentIdState<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['state']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiContentIdStateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdStateAvailableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
) {
  return ['wiki', '/wiki/rest/api/content/{id}/state/available', toValue(params)] as const
}

export function getWikiRestApiContentIdStateAvailableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiContentIdStateAvailableQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .state.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentIdStateAvailable<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiContentIdStateAvailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiContentIdStateAvailableQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .content(toValue(params))
          .state.available.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiContentIdVersionMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/version', 'POST'] as const
}

export function getPostWikiRestApiContentIdVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiContentIdVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .version.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiContentIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['version']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.content>['version']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiContentIdVersionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiContentIdVersionVersionNumberMutationKey() {
  return ['wiki', '/wiki/rest/api/content/{id}/version/{versionNumber}', 'DELETE'] as const
}

export function getDeleteWikiRestApiContentIdVersionVersionNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['version']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiContentIdVersionVersionNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .content(toValue(params))
        .version(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiContentIdVersionVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.content>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.content>['version']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.content>['version']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiContentIdVersionVersionNumberMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiContentStatesQueryKey() {
  return ['wiki', '/wiki/rest/api/content-states'] as const
}

export function getWikiRestApiContentStatesQueryOptions(
  options?: Parameters<(typeof client.wiki.rest.api)['content-states']['get']>[0],
) {
  return {
    queryKey: getWikiRestApiContentStatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api['content-states'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentStates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiContentStatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.wiki.rest.api)['content-states']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiContentStatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api['content-states'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiContentbodyConvertAsyncToMutationKey() {
  return ['wiki', '/wiki/rest/api/contentbody/convert/async/{to}', 'POST'] as const
}

export function getPostWikiRestApiContentbodyConvertAsyncToMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiContentbodyConvertAsyncToMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.contentbody.convert
        .async(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiContentbodyConvertAsyncTo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiContentbodyConvertAsyncToMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiContentbodyConvertAsyncIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0]>,
) {
  return ['wiki', '/wiki/rest/api/contentbody/convert/async/{id}', toValue(params)] as const
}

export function getWikiRestApiContentbodyConvertAsyncIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiContentbodyConvertAsyncIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.contentbody.convert
        .async(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentbodyConvertAsyncId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiContentbodyConvertAsyncIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiContentbodyConvertAsyncIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.contentbody.convert
          .async(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiContentbodyConvertAsyncBulkTasksQueryKey(
  options: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/contentbody/convert/async/bulk/tasks', keyArgs] as const
}

export function getWikiRestApiContentbodyConvertAsyncBulkTasksQueryOptions(
  options: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>[0],
) {
  return {
    queryKey: getWikiRestApiContentbodyConvertAsyncBulkTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiContentbodyConvertAsyncBulkTasks<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiContentbodyConvertAsyncBulkTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiContentbodyConvertAsyncBulkTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get(
          { ...clientOptions, fetch: { ...clientOptions.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiContentbodyConvertAsyncBulkTasksMutationKey() {
  return ['wiki', '/wiki/rest/api/contentbody/convert/async/bulk/tasks', 'POST'] as const
}

export function getPostWikiRestApiContentbodyConvertAsyncBulkTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiContentbodyConvertAsyncBulkTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiContentbodyConvertAsyncBulkTasks<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post
            >[0]
            options?: Parameters<
              typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiContentbodyConvertAsyncBulkTasksMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiLabelQueryKey(
  options: Parameters<typeof client.wiki.rest.api.label.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/label', keyArgs] as const
}

export function getWikiRestApiLabelQueryOptions(
  options: Parameters<typeof client.wiki.rest.api.label.get>[0],
) {
  return {
    queryKey: getWikiRestApiLabelQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.label.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiLabel<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiLabelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.label.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiLabelQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.label.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiGroupQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.group.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/group', keyArgs] as const
}

export function getWikiRestApiGroupQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.group.get>[0],
) {
  return {
    queryKey: getWikiRestApiGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.group.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiGroupMutationKey() {
  return ['wiki', '/wiki/rest/api/group', 'POST'] as const
}

export function getPostWikiRestApiGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.group.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.group.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wiki.rest.api.group.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.group.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.group.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.group.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.group.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wiki.rest.api.group.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.group.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiGroupByIdQueryKey(
  options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/group/by-id', keyArgs] as const
}

export function getWikiRestApiGroupByIdQueryOptions(
  options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['get']>[0],
) {
  return {
    queryKey: getWikiRestApiGroupByIdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.group['by-id'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiGroupById<
  TData = Extract<
    Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiGroupByIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiGroupByIdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.group['by-id'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiGroupByIdMutationKey() {
  return ['wiki', '/wiki/rest/api/group/by-id', 'DELETE'] as const
}

export function getDeleteWikiRestApiGroupByIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.wiki.rest.api.group)['by-id']['delete']>[0]
      options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiGroupByIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.group['by-id'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiGroupById<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.wiki.rest.api.group)['by-id']['delete']>[0]
            options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiGroupByIdMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiGroupPickerQueryKey(
  options: Parameters<typeof client.wiki.rest.api.group.picker.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/group/picker', keyArgs] as const
}

export function getWikiRestApiGroupPickerQueryOptions(
  options: Parameters<typeof client.wiki.rest.api.group.picker.get>[0],
) {
  return {
    queryKey: getWikiRestApiGroupPickerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.group.picker.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiGroupPicker<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiGroupPickerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.group.picker.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiGroupPickerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.group.picker.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiGroupGroupIdMembersByGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.group>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/group/{groupId}/membersByGroupId',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWikiRestApiGroupGroupIdMembersByGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.group>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiGroupGroupIdMembersByGroupIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .group(toValue(params))
        .membersByGroupId.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiGroupGroupIdMembersByGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.group>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiGroupGroupIdMembersByGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiGroupGroupIdMembersByGroupIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .group(toValue(params))
          .membersByGroupId.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiGroupUserByGroupIdMutationKey() {
  return ['wiki', '/wiki/rest/api/group/userByGroupId', 'POST'] as const
}

export function getPostWikiRestApiGroupUserByGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wiki.rest.api.group.userByGroupId.post>[0]
      options: Parameters<typeof client.wiki.rest.api.group.userByGroupId.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiGroupUserByGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.group.userByGroupId.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiGroupUserByGroupId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wiki.rest.api.group.userByGroupId.post>[0]
            options: Parameters<typeof client.wiki.rest.api.group.userByGroupId.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiGroupUserByGroupIdMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiGroupUserByGroupIdMutationKey() {
  return ['wiki', '/wiki/rest/api/group/userByGroupId', 'DELETE'] as const
}

export function getDeleteWikiRestApiGroupUserByGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.wiki.rest.api.group.userByGroupId.delete>[0]
      options: Parameters<typeof client.wiki.rest.api.group.userByGroupId.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiGroupUserByGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.group.userByGroupId.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiGroupUserByGroupId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.group.userByGroupId.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.wiki.rest.api.group.userByGroupId.delete>[0]
            options: Parameters<typeof client.wiki.rest.api.group.userByGroupId.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiGroupUserByGroupIdMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiLongtaskQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.longtask.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/longtask', keyArgs] as const
}

export function getWikiRestApiLongtaskQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.longtask.get>[0],
) {
  return {
    queryKey: getWikiRestApiLongtaskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.longtask.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiLongtask<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiLongtaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.longtask.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiLongtaskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.longtask.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiLongtaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.longtask>[0]>,
) {
  return ['wiki', '/wiki/rest/api/longtask/{id}', toValue(params)] as const
}

export function getWikiRestApiLongtaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.longtask>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.longtask>['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiLongtaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .longtask(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiLongtaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.longtask>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiLongtaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.longtask>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiLongtaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .longtask(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.relation>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.relation>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .relation(toValue(params))
        .from(toValue(params2))(toValue(params3))
        .to(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.relation>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                  >['to']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>
                  >['to']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .relation(toValue(params))
          .from(toValue(params2))(toValue(params3))
          .to(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.relation>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
      >
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    keyArgs,
  ] as const
}

export function getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.relation>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
      >
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
      >
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .relation(toValue(params))
        .from(toValue(params2))(toValue(params3))
        .to(toValue(params4))(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.relation>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
      >
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .relation(toValue(params))
          .from(toValue(params2))(toValue(params3))
          .to(toValue(params4))(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyMutationKey() {
  return [
    'wiki',
    '/wiki/rest/api/relation/{relationName}/from/{sourceType}/{sourceKey}/to/{targetType}/{targetKey}',
    'PUT',
  ] as const
}

export function getPutWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.relation>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
      >
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .relation(toValue(params))
        .from(toValue(params2))(toValue(params3))
        .to(toValue(params4))(toValue(params5))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.relation>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
      >
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4, params5)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyMutationKey() {
  return [
    'wiki',
    '/wiki/rest/api/relation/{relationName}/from/{sourceType}/{sourceKey}/to/{targetType}/{targetKey}',
    'DELETE',
  ] as const
}

export function getDeleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.relation>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
      >
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
            >
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .relation(toValue(params))
        .from(toValue(params2))(toValue(params3))
        .to(toValue(params4))(toValue(params5))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.relation>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
      >
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4, params5)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.relation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wiki.rest.api.relation>['to']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.relation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wiki.rest.api.relation>['to']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .relation(toValue(params))
        .to(toValue(params2))(toValue(params3))
        .from(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.relation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wiki.rest.api.relation>['to']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>
                  >['from']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>
                  >['from']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .relation(toValue(params))
          .to(toValue(params2))(toValue(params3))
          .from(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiSearchQueryKey(
  options: Parameters<typeof client.wiki.rest.api.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/search', keyArgs] as const
}

export function getWikiRestApiSearchQueryOptions(
  options: Parameters<typeof client.wiki.rest.api.search.get>[0],
) {
  return {
    queryKey: getWikiRestApiSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.search.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiSearchUserQueryKey(
  options: Parameters<typeof client.wiki.rest.api.search.user.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/search/user', keyArgs] as const
}

export function getWikiRestApiSearchUserQueryOptions(
  options: Parameters<typeof client.wiki.rest.api.search.user.get>[0],
) {
  return {
    queryKey: getWikiRestApiSearchUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.search.user.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSearchUser<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSearchUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.search.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiSearchUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.search.user.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiSettingsLookandfeelQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/settings/lookandfeel', keyArgs] as const
}

export function getWikiRestApiSettingsLookandfeelQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.get>[0],
) {
  return {
    queryKey: getWikiRestApiSettingsLookandfeelQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.settings.lookandfeel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSettingsLookandfeel<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSettingsLookandfeelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiSettingsLookandfeelQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.settings.lookandfeel.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWikiRestApiSettingsLookandfeelMutationKey() {
  return ['wiki', '/wiki/rest/api/settings/lookandfeel', 'PUT'] as const
}

export function getPutWikiRestApiSettingsLookandfeelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.put>[0]
      options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiSettingsLookandfeelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.settings.lookandfeel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWikiRestApiSettingsLookandfeel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.put>[0]
            options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWikiRestApiSettingsLookandfeelMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWikiRestApiSettingsLookandfeelCustomMutationKey() {
  return ['wiki', '/wiki/rest/api/settings/lookandfeel/custom', 'POST'] as const
}

export function getPostWikiRestApiSettingsLookandfeelCustomMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiSettingsLookandfeelCustomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.settings.lookandfeel.custom.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiSettingsLookandfeelCustom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiSettingsLookandfeelCustomMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiSettingsLookandfeelCustomMutationKey() {
  return ['wiki', '/wiki/rest/api/settings/lookandfeel/custom', 'DELETE'] as const
}

export function getDeleteWikiRestApiSettingsLookandfeelCustomMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>[0]
      options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiSettingsLookandfeelCustomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.settings.lookandfeel.custom.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiSettingsLookandfeelCustom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>[0]
            options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.custom.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiSettingsLookandfeelCustomMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiSettingsSystemInfoQueryKey() {
  return ['wiki', '/wiki/rest/api/settings/systemInfo'] as const
}

export function getWikiRestApiSettingsSystemInfoQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.settings.systemInfo.get>[0],
) {
  return {
    queryKey: getWikiRestApiSettingsSystemInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.settings.systemInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSettingsSystemInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSettingsSystemInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.settings.systemInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiSettingsSystemInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.settings.systemInfo.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiSettingsThemeQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.settings.theme.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/settings/theme', keyArgs] as const
}

export function getWikiRestApiSettingsThemeQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.settings.theme.get>[0],
) {
  return {
    queryKey: getWikiRestApiSettingsThemeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.settings.theme.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSettingsTheme<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSettingsThemeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.settings.theme.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiSettingsThemeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.settings.theme.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiSettingsThemeSelectedQueryKey() {
  return ['wiki', '/wiki/rest/api/settings/theme/selected'] as const
}

export function getWikiRestApiSettingsThemeSelectedQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.settings.theme.selected.get>[0],
) {
  return {
    queryKey: getWikiRestApiSettingsThemeSelectedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.settings.theme.selected.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSettingsThemeSelected<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSettingsThemeSelectedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.settings.theme.selected.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiSettingsThemeSelectedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.settings.theme.selected.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiSettingsThemeThemeKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.settings.theme>[0]>,
) {
  return ['wiki', '/wiki/rest/api/settings/theme/{themeKey}', toValue(params)] as const
}

export function getWikiRestApiSettingsThemeThemeKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.settings.theme>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiSettingsThemeThemeKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.settings
        .theme(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSettingsThemeThemeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.settings.theme>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSettingsThemeThemeKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiSettingsThemeThemeKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.settings
          .theme(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiSpaceMutationKey() {
  return ['wiki', '/wiki/rest/api/space', 'POST'] as const
}

export function getPostWikiRestApiSpaceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.space.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.space.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wiki.rest.api.space.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.space.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiSpaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.space.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiSpace<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.space.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.space.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wiki.rest.api.space.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.space.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiSpaceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWikiRestApiSpacePrivateMutationKey() {
  return ['wiki', '/wiki/rest/api/space/_private', 'POST'] as const
}

export function getPostWikiRestApiSpacePrivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.space._private.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.space._private.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wiki.rest.api.space._private.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.space._private.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiSpacePrivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.space._private.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiSpacePrivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.space._private.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.space._private.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wiki.rest.api.space._private.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.space._private.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiSpacePrivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutWikiRestApiSpaceSpaceKeyMutationKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}', 'PUT'] as const
}

export function getPutWikiRestApiSpaceSpaceKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['put']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiSpaceSpaceKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.space(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWikiRestApiSpaceSpaceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['put']>[0]
            options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWikiRestApiSpaceSpaceKeyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiSpaceSpaceKeyMutationKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}', 'DELETE'] as const
}

export function getDeleteWikiRestApiSpaceSpaceKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiSpaceSpaceKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiSpaceSpaceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiSpaceSpaceKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWikiRestApiSpaceSpaceKeyPermissionMutationKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/permission', 'POST'] as const
}

export function getPostWikiRestApiSpaceSpaceKeyPermissionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiSpaceSpaceKeyPermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .permission.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiSpaceSpaceKeyPermission<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.space>['permission']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiSpaceSpaceKeyPermissionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWikiRestApiSpaceSpaceKeyPermissionCustomContentMutationKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/permission/custom-content', 'POST'] as const
}

export function getPostWikiRestApiSpaceSpaceKeyPermissionCustomContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiSpaceSpaceKeyPermissionCustomContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .permission['custom-content'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.wiki.rest.api.space
                >['permission']['custom-content']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.space>['permission']['custom-content']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiSpaceSpaceKeyPermissionCustomContentMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiSpaceSpaceKeyPermissionIdMutationKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/permission/{id}', 'DELETE'] as const
}

export function getDeleteWikiRestApiSpaceSpaceKeyPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.space>['permission']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiSpaceSpaceKeyPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .permission(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiSpaceSpaceKeyPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.space>['permission']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiSpaceSpaceKeyPermissionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiSpaceSpaceKeySettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
) {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/settings', toValue(params)] as const
}

export function getWikiRestApiSpaceSpaceKeySettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiSpaceSpaceKeySettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSpaceSpaceKeySettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSpaceSpaceKeySettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiSpaceSpaceKeySettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .space(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWikiRestApiSpaceSpaceKeySettingsMutationKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/settings', 'PUT'] as const
}

export function getPutWikiRestApiSpaceSpaceKeySettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiSpaceSpaceKeySettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWikiRestApiSpaceSpaceKeySettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.space>['settings']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWikiRestApiSpaceSpaceKeySettingsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiSpaceSpaceKeyStateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
) {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/state', toValue(params)] as const
}

export function getWikiRestApiSpaceSpaceKeyStateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiSpaceSpaceKeyStateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .state.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSpaceSpaceKeyState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSpaceSpaceKeyStateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiSpaceSpaceKeyStateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .space(toValue(params))
          .state.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiSpaceSpaceKeyStateSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
) {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/state/settings', toValue(params)] as const
}

export function getWikiRestApiSpaceSpaceKeyStateSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiSpaceSpaceKeyStateSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .state.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSpaceSpaceKeyStateSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSpaceSpaceKeyStateSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiSpaceSpaceKeyStateSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .space(toValue(params))
          .state.settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiSpaceSpaceKeyStateContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/space/{spaceKey}/state/content',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWikiRestApiSpaceSpaceKeyStateContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiSpaceSpaceKeyStateContentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .state.content.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSpaceSpaceKeyStateContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSpaceSpaceKeyStateContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiSpaceSpaceKeyStateContentQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .space(toValue(params))
          .state.content.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiSpaceSpaceKeyThemeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
) {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/theme', toValue(params)] as const
}

export function getWikiRestApiSpaceSpaceKeyThemeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiSpaceSpaceKeyThemeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .theme.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSpaceSpaceKeyTheme<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSpaceSpaceKeyThemeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiSpaceSpaceKeyThemeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .space(toValue(params))
          .theme.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWikiRestApiSpaceSpaceKeyThemeMutationKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/theme', 'PUT'] as const
}

export function getPutWikiRestApiSpaceSpaceKeyThemeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiSpaceSpaceKeyThemeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .theme.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWikiRestApiSpaceSpaceKeyTheme<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>[0]
            options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWikiRestApiSpaceSpaceKeyThemeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiSpaceSpaceKeyThemeMutationKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/theme', 'DELETE'] as const
}

export function getDeleteWikiRestApiSpaceSpaceKeyThemeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiSpaceSpaceKeyThemeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .theme.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiSpaceSpaceKeyTheme<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.space>['theme']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiSpaceSpaceKeyThemeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiSpaceSpaceKeyWatchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/watch', toValue(params), keyArgs] as const
}

export function getWikiRestApiSpaceSpaceKeyWatchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiSpaceSpaceKeyWatchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .watch.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSpaceSpaceKeyWatch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSpaceSpaceKeyWatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiSpaceSpaceKeyWatchQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .space(toValue(params))
          .watch.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiSpaceSpaceKeyLabelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/label', toValue(params), keyArgs] as const
}

export function getWikiRestApiSpaceSpaceKeyLabelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiSpaceSpaceKeyLabelQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .label.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiSpaceSpaceKeyLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiSpaceSpaceKeyLabelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiSpaceSpaceKeyLabelQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .space(toValue(params))
          .label.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiSpaceSpaceKeyLabelMutationKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/label', 'POST'] as const
}

export function getPostWikiRestApiSpaceSpaceKeyLabelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiSpaceSpaceKeyLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .label.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiSpaceSpaceKeyLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiSpaceSpaceKeyLabelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiSpaceSpaceKeyLabelMutationKey() {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/label', 'DELETE'] as const
}

export function getDeleteWikiRestApiSpaceSpaceKeyLabelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>[0]
      options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiSpaceSpaceKeyLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .space(toValue(params))
        .label.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiSpaceSpaceKeyLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.space>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>[0]
            options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiSpaceSpaceKeyLabelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutWikiRestApiTemplateMutationKey() {
  return ['wiki', '/wiki/rest/api/template', 'PUT'] as const
}

export function getPutWikiRestApiTemplateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.template.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.template.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wiki.rest.api.template.put>[0]
      options?: Parameters<typeof client.wiki.rest.api.template.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.template.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWikiRestApiTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.template.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.template.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wiki.rest.api.template.put>[0]
            options?: Parameters<typeof client.wiki.rest.api.template.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWikiRestApiTemplateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWikiRestApiTemplateMutationKey() {
  return ['wiki', '/wiki/rest/api/template', 'POST'] as const
}

export function getPostWikiRestApiTemplateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.template.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.template.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wiki.rest.api.template.post>[0]
      options?: Parameters<typeof client.wiki.rest.api.template.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.template.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.template.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wiki.rest.api.template.post>[0]
            options?: Parameters<typeof client.wiki.rest.api.template.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiTemplateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiTemplateBlueprintQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.template.blueprint.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/template/blueprint', keyArgs] as const
}

export function getWikiRestApiTemplateBlueprintQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.template.blueprint.get>[0],
) {
  return {
    queryKey: getWikiRestApiTemplateBlueprintQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.template.blueprint.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiTemplateBlueprint<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiTemplateBlueprintQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.template.blueprint.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiTemplateBlueprintQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.template.blueprint.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiTemplatePageQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.template.page.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/template/page', keyArgs] as const
}

export function getWikiRestApiTemplatePageQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.template.page.get>[0],
) {
  return {
    queryKey: getWikiRestApiTemplatePageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.template.page.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiTemplatePage<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiTemplatePageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.template.page.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiTemplatePageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.template.page.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiTemplateContentTemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.template>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/template/{contentTemplateId}', toValue(params), keyArgs] as const
}

export function getWikiRestApiTemplateContentTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.template>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiTemplateContentTemplateIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .template(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiTemplateContentTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.template>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiTemplateContentTemplateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiTemplateContentTemplateIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .template(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiTemplateContentTemplateIdMutationKey() {
  return ['wiki', '/wiki/rest/api/template/{contentTemplateId}', 'DELETE'] as const
}

export function getDeleteWikiRestApiTemplateContentTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.template>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiTemplateContentTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .template(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiTemplateContentTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.template>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiTemplateContentTemplateIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiUserQueryKey(
  options: Parameters<typeof client.wiki.rest.api.user.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user', keyArgs] as const
}

export function getWikiRestApiUserQueryOptions(
  options: Parameters<typeof client.wiki.rest.api.user.get>[0],
) {
  return {
    queryKey: getWikiRestApiUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.user.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiUser<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.user.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiUserAnonymousQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.user.anonymous.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/anonymous', keyArgs] as const
}

export function getWikiRestApiUserAnonymousQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.user.anonymous.get>[0],
) {
  return {
    queryKey: getWikiRestApiUserAnonymousQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.user.anonymous.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiUserAnonymous<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiUserAnonymousQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.user.anonymous.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiUserAnonymousQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.user.anonymous.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiUserCurrentQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.user.current.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/current', keyArgs] as const
}

export function getWikiRestApiUserCurrentQueryOptions(
  options?: Parameters<typeof client.wiki.rest.api.user.current.get>[0],
) {
  return {
    queryKey: getWikiRestApiUserCurrentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.user.current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiUserCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiUserCurrentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.user.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiUserCurrentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.user.current.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiUserMemberofQueryKey(
  options: Parameters<typeof client.wiki.rest.api.user.memberof.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/memberof', keyArgs] as const
}

export function getWikiRestApiUserMemberofQueryOptions(
  options: Parameters<typeof client.wiki.rest.api.user.memberof.get>[0],
) {
  return {
    queryKey: getWikiRestApiUserMemberofQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.user.memberof.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiUserMemberof<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiUserMemberofQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.memberof.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiUserMemberofQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.user.memberof.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiUserBulkQueryKey(
  options: Parameters<typeof client.wiki.rest.api.user.bulk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/bulk', keyArgs] as const
}

export function getWikiRestApiUserBulkQueryOptions(
  options: Parameters<typeof client.wiki.rest.api.user.bulk.get>[0],
) {
  return {
    queryKey: getWikiRestApiUserBulkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.user.bulk.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiUserBulk<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiUserBulkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.bulk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiUserBulkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.user.bulk.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiUserWatchContentContentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.content>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/user/watch/content/{contentId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWikiRestApiUserWatchContentContentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.content>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiUserWatchContentContentIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.user.watch
        .content(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiUserWatchContentContentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.content>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiUserWatchContentContentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiUserWatchContentContentIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .content(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiUserWatchContentContentIdMutationKey() {
  return ['wiki', '/wiki/rest/api/user/watch/content/{contentId}', 'POST'] as const
}

export function getPostWikiRestApiUserWatchContentContentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiUserWatchContentContentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.user.watch
        .content(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiUserWatchContentContentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.user.watch.content>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiUserWatchContentContentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiUserWatchContentContentIdMutationKey() {
  return ['wiki', '/wiki/rest/api/user/watch/content/{contentId}', 'DELETE'] as const
}

export function getDeleteWikiRestApiUserWatchContentContentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.content>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>[0]
      options: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiUserWatchContentContentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.user.watch
        .content(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiUserWatchContentContentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.content>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiUserWatchContentContentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiUserWatchLabelLabelNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.label>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/watch/label/{labelName}', toValue(params), keyArgs] as const
}

export function getWikiRestApiUserWatchLabelLabelNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.label>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiUserWatchLabelLabelNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.user.watch
        .label(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiUserWatchLabelLabelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.label>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiUserWatchLabelLabelNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiUserWatchLabelLabelNameQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .label(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiUserWatchLabelLabelNameMutationKey() {
  return ['wiki', '/wiki/rest/api/user/watch/label/{labelName}', 'POST'] as const
}

export function getPostWikiRestApiUserWatchLabelLabelNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.label>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>[0]
      options: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiUserWatchLabelLabelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.user.watch
        .label(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiUserWatchLabelLabelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.label>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>[0]
            options: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiUserWatchLabelLabelNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiUserWatchLabelLabelNameMutationKey() {
  return ['wiki', '/wiki/rest/api/user/watch/label/{labelName}', 'DELETE'] as const
}

export function getDeleteWikiRestApiUserWatchLabelLabelNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.label>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiUserWatchLabelLabelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.user.watch
        .label(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiUserWatchLabelLabelName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.label>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.user.watch.label>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiUserWatchLabelLabelNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiUserWatchSpaceSpaceKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.space>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/watch/space/{spaceKey}', toValue(params), keyArgs] as const
}

export function getWikiRestApiUserWatchSpaceSpaceKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.space>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiUserWatchSpaceSpaceKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.user.watch
        .space(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiUserWatchSpaceSpaceKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.space>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiUserWatchSpaceSpaceKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiUserWatchSpaceSpaceKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.user.watch
          .space(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestApiUserWatchSpaceSpaceKeyMutationKey() {
  return ['wiki', '/wiki/rest/api/user/watch/space/{spaceKey}', 'POST'] as const
}

export function getPostWikiRestApiUserWatchSpaceSpaceKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.space>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>[0]
      options: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiUserWatchSpaceSpaceKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.user.watch
        .space(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiUserWatchSpaceSpaceKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.space>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>[0]
            options: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiUserWatchSpaceSpaceKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiUserWatchSpaceSpaceKeyMutationKey() {
  return ['wiki', '/wiki/rest/api/user/watch/space/{spaceKey}', 'DELETE'] as const
}

export function getDeleteWikiRestApiUserWatchSpaceSpaceKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.space>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiUserWatchSpaceSpaceKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api.user.watch
        .space(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiUserWatchSpaceSpaceKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user.watch.space>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.wiki.rest.api.user.watch.space>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiUserWatchSpaceSpaceKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiUserEmailQueryKey(
  options: Parameters<typeof client.wiki.rest.api.user.email.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/email', keyArgs] as const
}

export function getWikiRestApiUserEmailQueryOptions(
  options: Parameters<typeof client.wiki.rest.api.user.email.get>[0],
) {
  return {
    queryKey: getWikiRestApiUserEmailQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.user.email.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiUserEmail<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiUserEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiUserEmailQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.user.email.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiUserEmailBulkQueryKey(
  options: Parameters<typeof client.wiki.rest.api.user.email.bulk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/email/bulk', keyArgs] as const
}

export function getWikiRestApiUserEmailBulkQueryOptions(
  options: Parameters<typeof client.wiki.rest.api.user.email.bulk.get>[0],
) {
  return {
    queryKey: getWikiRestApiUserEmailBulkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.user.email.bulk.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiUserEmailBulk<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiUserEmailBulkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.email.bulk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestApiUserEmailBulkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.user.email.bulk.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestAtlassianConnect1AppModuleDynamicQueryKey() {
  return ['wiki', '/wiki/rest/atlassian-connect/1/app/module/dynamic'] as const
}

export function getWikiRestAtlassianConnect1AppModuleDynamicQueryOptions(
  options?: Parameters<
    (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
  >[0],
) {
  return {
    queryKey: getWikiRestAtlassianConnect1AppModuleDynamicQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest['atlassian-connect'][
        '1'
      ].app.module.dynamic.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestAtlassianConnect1AppModuleDynamic<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestAtlassianConnect1AppModuleDynamicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWikiRestAtlassianConnect1AppModuleDynamicQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest['atlassian-connect'][
          '1'
        ].app.module.dynamic.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWikiRestAtlassianConnect1AppModuleDynamicMutationKey() {
  return ['wiki', '/wiki/rest/atlassian-connect/1/app/module/dynamic', 'POST'] as const
}

export function getPostWikiRestAtlassianConnect1AppModuleDynamicMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
      >[0]
      options?: Parameters<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestAtlassianConnect1AppModuleDynamicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest['atlassian-connect'][
        '1'
      ].app.module.dynamic.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
            >[0]
            options?: Parameters<
              (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestAtlassianConnect1AppModuleDynamicMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestAtlassianConnect1AppModuleDynamicMutationKey() {
  return ['wiki', '/wiki/rest/atlassian-connect/1/app/module/dynamic', 'DELETE'] as const
}

export function getDeleteWikiRestAtlassianConnect1AppModuleDynamicMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
      >[0]
      options: Parameters<
        (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestAtlassianConnect1AppModuleDynamicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest['atlassian-connect'][
        '1'
      ].app.module.dynamic.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
            >[0]
            options: Parameters<
              (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestAtlassianConnect1AppModuleDynamicMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWikiRestApiAnalyticsContentContentIdViewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.analytics.content>[0]>,
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/analytics/content/{contentId}/views',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWikiRestApiAnalyticsContentContentIdViewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.analytics.content>[0]>,
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiAnalyticsContentContentIdViewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.analytics
        .content(toValue(params))
        .views.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiAnalyticsContentContentIdViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.analytics.content>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiAnalyticsContentContentIdViewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiAnalyticsContentContentIdViewsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.analytics
          .content(toValue(params))
          .views.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiAnalyticsContentContentIdViewersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.analytics.content>[0]>,
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wiki',
    '/wiki/rest/api/analytics/content/{contentId}/viewers',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWikiRestApiAnalyticsContentContentIdViewersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.analytics.content>[0]>,
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWikiRestApiAnalyticsContentContentIdViewersQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api.analytics
        .content(toValue(params))
        .viewers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiAnalyticsContentContentIdViewers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.analytics.content>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiAnalyticsContentContentIdViewersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWikiRestApiAnalyticsContentContentIdViewersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api.analytics
          .content(toValue(params))
          .viewers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiUserUserIdPropertyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/{userId}/property', toValue(params), keyArgs] as const
}

export function getWikiRestApiUserUserIdPropertyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user>[0]>,
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiUserUserIdPropertyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .user(toValue(params))
        .property.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiUserUserIdProperty<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiUserUserIdPropertyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiUserUserIdPropertyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .user(toValue(params))
          .property.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWikiRestApiUserUserIdPropertyKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0]
  >,
) {
  return [
    'wiki',
    '/wiki/rest/api/user/{userId}/property/{key}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getWikiRestApiUserUserIdPropertyKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getWikiRestApiUserUserIdPropertyKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wiki.rest.api
        .user(toValue(params))
        .property(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWikiRestApiUserUserIdPropertyKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWikiRestApiUserUserIdPropertyKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWikiRestApiUserUserIdPropertyKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wiki.rest.api
          .user(toValue(params))
          .property(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWikiRestApiUserUserIdPropertyKeyMutationKey() {
  return ['wiki', '/wiki/rest/api/user/{userId}/property/{key}', 'PUT'] as const
}

export function getPutWikiRestApiUserUserIdPropertyKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWikiRestApiUserUserIdPropertyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .user(toValue(params))
        .property(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWikiRestApiUserUserIdPropertyKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWikiRestApiUserUserIdPropertyKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWikiRestApiUserUserIdPropertyKeyMutationKey() {
  return ['wiki', '/wiki/rest/api/user/{userId}/property/{key}', 'POST'] as const
}

export function getPostWikiRestApiUserUserIdPropertyKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWikiRestApiUserUserIdPropertyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .user(toValue(params))
        .property(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWikiRestApiUserUserIdPropertyKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWikiRestApiUserUserIdPropertyKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWikiRestApiUserUserIdPropertyKeyMutationKey() {
  return ['wiki', '/wiki/rest/api/user/{userId}/property/{key}', 'DELETE'] as const
}

export function getDeleteWikiRestApiUserUserIdPropertyKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWikiRestApiUserUserIdPropertyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wiki.rest.api
        .user(toValue(params))
        .property(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWikiRestApiUserUserIdPropertyKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wiki.rest.api.user>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWikiRestApiUserUserIdPropertyKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
