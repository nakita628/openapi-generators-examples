import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getWikiRestApiAuditQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>['error'], null>,
>(options?: Parameters<typeof client.wiki.rest.api.audit.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiAuditQueryKey>
  >({
    queryKey: getWikiRestApiAuditQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.audit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiAuditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.audit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWikiRestApiAuditQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiAudit<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.audit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiAuditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.audit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWikiRestApiAuditQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getWikiRestApiAuditExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.wiki.rest.api.audit.export.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiAuditExportQueryKey>
  >({
    queryKey: getWikiRestApiAuditExportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.audit.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiAuditExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.audit.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWikiRestApiAuditExportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiAuditExport<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.audit.export.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiAuditExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.audit.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWikiRestApiAuditExportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiAuditRetentionQueryKey() {
  return ['wiki', '/wiki/rest/api/audit/retention'] as const
}

export function getWikiRestApiAuditRetentionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.wiki.rest.api.audit.retention.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiAuditRetentionQueryKey>
  >({
    queryKey: getWikiRestApiAuditRetentionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.audit.retention.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiAuditRetentionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.audit.retention.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWikiRestApiAuditRetentionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiAuditRetention<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.audit.retention.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiAuditRetentionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.audit.retention.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWikiRestApiAuditRetentionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getWikiRestApiAuditSinceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>['error'], null>,
>(options?: Parameters<typeof client.wiki.rest.api.audit.since.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiAuditSinceQueryKey>
  >({
    queryKey: getWikiRestApiAuditSinceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.audit.since.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiAuditSinceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.audit.since.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWikiRestApiAuditSinceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiAuditSince<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.audit.since.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiAuditSinceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.audit.since.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWikiRestApiAuditSinceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.wiki.rest.api.content.blueprint.instance>[0]) {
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
        .instance(params)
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
  params: Parameters<typeof client.wiki.rest.api.content.blueprint.instance>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.wiki.rest.api.content.blueprint.instance>[0]) {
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
        .instance(params)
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
  params: Parameters<typeof client.wiki.rest.api.content.blueprint.instance>[0],
  options?: {
    mutation?: Omit<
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

export function getWikiRestApiContentSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.wiki.rest.api.content.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiContentSearchQueryKey>
  >({
    queryKey: getWikiRestApiContentSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.content.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.content.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWikiRestApiContentSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentSearch<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.content.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.content.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWikiRestApiContentSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
        .content(params)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['move']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>[0],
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
        .content(params)
        .move(params2)(params3)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['move']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['move']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
        .content(params)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
        .content(params)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0],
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
        .content(params)
        .child.attachment(params2)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0],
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
        .content(params)
        .child.attachment(params2)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0],
  options?: {
    mutation?: Omit<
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

export function getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']
    >['download']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadQueryKey>
  >({
    queryKey: getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .child.attachment(params2)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadQueryKey>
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
      ...getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdChildAttachmentAttachmentIdDownload<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['child']['attachment']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdChildAttachmentAttachmentIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdDescendantQueryKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/{id}/descendant', params, keyArgs] as const
}

export function getWikiRestApiContentIdDescendantQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiContentIdDescendantQueryKey>
  >({
    queryKey: getWikiRestApiContentIdDescendantQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .descendant.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentIdDescendantQueryKey>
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
      ...getWikiRestApiContentIdDescendantQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdDescendant<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentIdDescendantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdDescendantQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdDescendantTypeQueryKey(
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

export function getWikiRestApiContentIdDescendantTypeQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['descendant']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiContentIdDescendantTypeQueryKey>
  >({
    queryKey: getWikiRestApiContentIdDescendantTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .descendant(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getWikiRestApiContentIdDescendantTypeQueryKey>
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
      ...getWikiRestApiContentIdDescendantTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdDescendantType<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['descendant']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getWikiRestApiContentIdDescendantTypeQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdDescendantTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdHistoryVersionMacroIdMacroIdQueryKey(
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

export function getWikiRestApiContentIdHistoryVersionMacroIdMacroIdQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getWikiRestApiContentIdHistoryVersionMacroIdMacroIdQueryKey>
  >({
    queryKey: getWikiRestApiContentIdHistoryVersionMacroIdMacroIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .history(params2)
        .macro.id(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getWikiRestApiContentIdHistoryVersionMacroIdMacroIdQueryKey>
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
      ...getWikiRestApiContentIdHistoryVersionMacroIdMacroIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdHistoryVersionMacroIdMacroId<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['history']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['history']>['macro']['id']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getWikiRestApiContentIdHistoryVersionMacroIdMacroIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdHistoryVersionMacroIdMacroIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToQueryKey(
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

export function getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToQueryOptions<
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
  return queryOptions<
    Extract<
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
    TError,
    TData,
    ReturnType<typeof getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToQueryKey>
  >({
    queryKey: getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .history(params2)
        .macro.id(params3)
        .convert(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
    query?: Omit<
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
        ReturnType<typeof getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToQueryKey>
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
      ...getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertTo<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertToQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToQueryKey(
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

export function getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToQueryOptions<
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
  return queryOptions<
    Extract<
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
    TError,
    TData,
    ReturnType<typeof getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToQueryKey>
  >({
    queryKey: getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .history(params2)
        .macro.id(params3)
        .convert.async(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
    query?: Omit<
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
        ReturnType<typeof getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToQueryKey>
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
      ...getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncTo<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncToQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
      const { data, error } = await client.wiki.rest.api.content(params).label.post(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
      const { data, error } = await client.wiki.rest.api.content(params).label.delete(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']>[0],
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
        .content(params)
        .label(params2)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['label']>[0],
  options?: {
    mutation?: Omit<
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

export function getWikiRestApiContentIdNotificationChildCreatedQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.wiki.rest.api.content>['notification']['child-created']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiContentIdNotificationChildCreatedQueryKey>
  >({
    queryKey: getWikiRestApiContentIdNotificationChildCreatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .notification['child-created'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getWikiRestApiContentIdNotificationChildCreatedQueryKey>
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
      ...getWikiRestApiContentIdNotificationChildCreatedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdNotificationChildCreated<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getWikiRestApiContentIdNotificationChildCreatedQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdNotificationChildCreatedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdNotificationCreatedQueryKey(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/{id}/notification/created', params, keyArgs] as const
}

export function getWikiRestApiContentIdNotificationCreatedQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['notification']['created']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getWikiRestApiContentIdNotificationCreatedQueryKey>
  >({
    queryKey: getWikiRestApiContentIdNotificationCreatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .notification.created.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getWikiRestApiContentIdNotificationCreatedQueryKey>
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
      ...getWikiRestApiContentIdNotificationCreatedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdNotificationCreated<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getWikiRestApiContentIdNotificationCreatedQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdNotificationCreatedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
        .content(params)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
      const { data, error } = await client.wiki.rest.api.content(params).copy.post(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
        .content(params)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/{id}/restriction', params, keyArgs] as const
}

export function getWikiRestApiContentIdRestrictionQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiContentIdRestrictionQueryKey>
  >({
    queryKey: getWikiRestApiContentIdRestrictionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .restriction.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentIdRestrictionQueryKey>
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
      ...getWikiRestApiContentIdRestrictionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdRestriction<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentIdRestrictionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdRestrictionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
        .content(params)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.wiki.rest.api.content>['restriction']['put']
          >[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
        .content(params)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
        .content(params)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/{id}/restriction/byOperation', params, keyArgs] as const
}

export function getWikiRestApiContentIdRestrictionByOperationQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getWikiRestApiContentIdRestrictionByOperationQueryKey>
  >({
    queryKey: getWikiRestApiContentIdRestrictionByOperationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .restriction.byOperation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getWikiRestApiContentIdRestrictionByOperationQueryKey>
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
      ...getWikiRestApiContentIdRestrictionByOperationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdRestrictionByOperation<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getWikiRestApiContentIdRestrictionByOperationQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdRestrictionByOperationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdRestrictionByOperationOperationKeyQueryKey(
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

export function getWikiRestApiContentIdRestrictionByOperationOperationKeyQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getWikiRestApiContentIdRestrictionByOperationOperationKeyQueryKey>
  >({
    queryKey: getWikiRestApiContentIdRestrictionByOperationOperationKeyQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .restriction.byOperation(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getWikiRestApiContentIdRestrictionByOperationOperationKeyQueryKey>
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
      ...getWikiRestApiContentIdRestrictionByOperationOperationKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdRestrictionByOperationOperationKey<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getWikiRestApiContentIdRestrictionByOperationOperationKeyQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdRestrictionByOperationOperationKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdQueryKey(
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

export function getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
    >['byGroupId']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
      >['byGroupId']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdQueryKey
    >
  >({
    queryKey: getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .restriction.byOperation(params2)
        .byGroupId(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
    query?: Omit<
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
        ReturnType<
          typeof getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdQueryKey
        >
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
      ...getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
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
        .content(params)
        .restriction.byOperation(params2)
        .byGroupId(params3)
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
    mutation?: Omit<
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
        .content(params)
        .restriction.byOperation(params2)
        .byGroupId(params3)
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
    mutation?: Omit<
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

export function getWikiRestApiContentIdRestrictionByOperationOperationKeyUserQueryOptions<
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
  return queryOptions<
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
    ReturnType<typeof getWikiRestApiContentIdRestrictionByOperationOperationKeyUserQueryKey>
  >({
    queryKey: getWikiRestApiContentIdRestrictionByOperationOperationKeyUserQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .restriction.byOperation(params2)
        .user.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getWikiRestApiContentIdRestrictionByOperationOperationKeyUserQueryKey>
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
      ...getWikiRestApiContentIdRestrictionByOperationOperationKeyUserQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdRestrictionByOperationOperationKeyUser<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getWikiRestApiContentIdRestrictionByOperationOperationKeyUserQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdRestrictionByOperationOperationKeyUserQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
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
        .content(params)
        .restriction.byOperation(params2)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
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
        .content(params)
        .restriction.byOperation(params2)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['restriction']['byOperation']
  >[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/content/{id}/state', params, keyArgs] as const
}

export function getWikiRestApiContentIdStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiContentIdStateQueryKey>
  >({
    queryKey: getWikiRestApiContentIdStateQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .state.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentIdStateQueryKey>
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
      ...getWikiRestApiContentIdStateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentIdStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.content>['state']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdStateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
      const { data, error } = await client.wiki.rest.api.content(params).state.put(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
      const { data, error } = await client.wiki.rest.api.content(params).state.delete(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
) {
  return ['wiki', '/wiki/rest/api/content/{id}/state/available', params] as const
}

export function getWikiRestApiContentIdStateAvailableQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiContentIdStateAvailableQueryKey>
  >({
    queryKey: getWikiRestApiContentIdStateAvailableQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .content(params)
        .state.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentIdStateAvailableQueryKey>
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
      ...getWikiRestApiContentIdStateAvailableQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentIdStateAvailable<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.content>['state']['available']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentIdStateAvailableQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentIdStateAvailableQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.wiki.rest.api.content>[0]) {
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
      const { data, error } = await client.wiki.rest.api.content(params).version.post(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['version']>[0],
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
        .content(params)
        .version(params2)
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
  params: Parameters<typeof client.wiki.rest.api.content>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.content>['version']>[0],
  options?: {
    mutation?: Omit<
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

export function getWikiRestApiContentStatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.wiki.rest.api)['content-states']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiContentStatesQueryKey>
  >({
    queryKey: getWikiRestApiContentStatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api['content-states'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.wiki.rest.api)['content-states']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWikiRestApiContentStatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentStates<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.wiki.rest.api)['content-states']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.wiki.rest.api)['content-states']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWikiRestApiContentStatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0]) {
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
        .async(params)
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
  params: Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0],
) {
  return ['wiki', '/wiki/rest/api/contentbody/convert/async/{id}', params] as const
}

export function getWikiRestApiContentbodyConvertAsyncIdQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiContentbodyConvertAsyncIdQueryKey>
  >({
    queryKey: getWikiRestApiContentbodyConvertAsyncIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.contentbody.convert
        .async(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentbodyConvertAsyncIdQueryKey>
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
      ...getWikiRestApiContentbodyConvertAsyncIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentbodyConvertAsyncId<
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
  params: Parameters<typeof client.wiki.rest.api.contentbody.convert.async>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentbodyConvertAsyncIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentbodyConvertAsyncIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getWikiRestApiContentbodyConvertAsyncBulkTasksQueryOptions<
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
>(options: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiContentbodyConvertAsyncBulkTasksQueryKey>
  >({
    queryKey: getWikiRestApiContentbodyConvertAsyncBulkTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentbodyConvertAsyncBulkTasksQueryKey>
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
      ...getWikiRestApiContentbodyConvertAsyncBulkTasksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiContentbodyConvertAsyncBulkTasks<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiContentbodyConvertAsyncBulkTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getWikiRestApiContentbodyConvertAsyncBulkTasksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post>[0]
          options?: Parameters<
            typeof client.wiki.rest.api.contentbody.convert.async.bulk.tasks.post
          >[1]
        },
        TOnMutateResult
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

export function getWikiRestApiLabelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>['error'], null>,
>(options: Parameters<typeof client.wiki.rest.api.label.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiLabelQueryKey>
  >({
    queryKey: getWikiRestApiLabelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.label.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.label.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWikiRestApiLabelQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiLabel<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.label.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.label.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWikiRestApiLabelQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiGroupQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.group.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/group', keyArgs] as const
}

export function getWikiRestApiGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>['error'], null>,
>(options?: Parameters<typeof client.wiki.rest.api.group.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiGroupQueryKey>
  >({
    queryKey: getWikiRestApiGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWikiRestApiGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.group.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWikiRestApiGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getWikiRestApiGroupByIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiGroupByIdQueryKey>
  >({
    queryKey: getWikiRestApiGroupByIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.group['by-id'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiGroupByIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWikiRestApiGroupByIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiGroupById<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.wiki.rest.api.group)['by-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiGroupByIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.wiki.rest.api.group)['by-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWikiRestApiGroupByIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getWikiRestApiGroupPickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.wiki.rest.api.group.picker.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiGroupPickerQueryKey>
  >({
    queryKey: getWikiRestApiGroupPickerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.group.picker.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiGroupPickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.group.picker.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWikiRestApiGroupPickerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiGroupPicker<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.group.picker.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiGroupPickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.group.picker.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWikiRestApiGroupPickerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiGroupGroupIdMembersByGroupIdQueryKey(
  params: Parameters<typeof client.wiki.rest.api.group>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/group/{groupId}/membersByGroupId', params, keyArgs] as const
}

export function getWikiRestApiGroupGroupIdMembersByGroupIdQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.group>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiGroupGroupIdMembersByGroupIdQueryKey>
  >({
    queryKey: getWikiRestApiGroupGroupIdMembersByGroupIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .group(params)
        .membersByGroupId.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.group>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiGroupGroupIdMembersByGroupIdQueryKey>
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
      ...getWikiRestApiGroupGroupIdMembersByGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiGroupGroupIdMembersByGroupId<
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
  params: Parameters<typeof client.wiki.rest.api.group>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.group>['membersByGroupId']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiGroupGroupIdMembersByGroupIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiGroupGroupIdMembersByGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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

export function getWikiRestApiLongtaskQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>['error'], null>,
>(options?: Parameters<typeof client.wiki.rest.api.longtask.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiLongtaskQueryKey>
  >({
    queryKey: getWikiRestApiLongtaskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.longtask.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiLongtaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.longtask.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWikiRestApiLongtaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiLongtask<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.longtask.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiLongtaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.longtask.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWikiRestApiLongtaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiLongtaskIdQueryKey(
  params: Parameters<typeof client.wiki.rest.api.longtask>[0],
) {
  return ['wiki', '/wiki/rest/api/longtask/{id}', params] as const
}

export function getWikiRestApiLongtaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.longtask>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.longtask>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiLongtaskIdQueryKey>
  >({
    queryKey: getWikiRestApiLongtaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .longtask(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.longtask>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiLongtaskIdQueryKey>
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
      ...getWikiRestApiLongtaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiLongtaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.longtask>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.longtask>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiLongtaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.longtask>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiLongtaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeQueryKey(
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

export function getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeQueryOptions<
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
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeQueryKey>
  >({
    queryKey: getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .relation(params)
        .from(params2)(params3)
        .to(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeQueryKey
        >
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
      ...getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetType<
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
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['from']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['from']>>['to']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyQueryKey(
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

export function getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyQueryOptions<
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
  return queryOptions<
    Extract<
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
    TError,
    TData,
    ReturnType<
      typeof getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyQueryKey
    >
  >({
    queryKey:
      getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .relation(params)
        .from(params2)(params3)
        .to(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
    query?: Omit<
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
        ReturnType<
          typeof getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyQueryKey
        >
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
      ...getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKeyQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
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
        .relation(params)
        .from(params2)(params3)
        .to(params4)(params5)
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
    mutation?: Omit<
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
        .relation(params)
        .from(params2)(params3)
        .to(params4)(params5)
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
    mutation?: Omit<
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

export function getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeQueryOptions<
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
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeQueryKey>
  >({
    queryKey: getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .relation(params)
        .to(params2)(params3)
        .from(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['to']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeQueryKey
        >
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
      ...getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceType<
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
  params: Parameters<typeof client.wiki.rest.api.relation>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.relation>['to']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.relation>['to']>>['from']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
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

export function getWikiRestApiSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>['error'], null>,
>(options: Parameters<typeof client.wiki.rest.api.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSearchQueryKey>
  >({
    queryKey: getWikiRestApiSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWikiRestApiSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWikiRestApiSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiSearchUserQueryKey(
  options: Parameters<typeof client.wiki.rest.api.search.user.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/search/user', keyArgs] as const
}

export function getWikiRestApiSearchUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>['error'], null>,
>(options: Parameters<typeof client.wiki.rest.api.search.user.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSearchUserQueryKey>
  >({
    queryKey: getWikiRestApiSearchUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.search.user.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSearchUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.search.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWikiRestApiSearchUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSearchUser<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.search.user.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSearchUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.search.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWikiRestApiSearchUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiSettingsLookandfeelQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/settings/lookandfeel', keyArgs] as const
}

export function getWikiRestApiSettingsLookandfeelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSettingsLookandfeelQueryKey>
  >({
    queryKey: getWikiRestApiSettingsLookandfeelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.settings.lookandfeel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSettingsLookandfeelQueryKey>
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
      ...getWikiRestApiSettingsLookandfeelQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSettingsLookandfeel<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.settings.lookandfeel.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSettingsLookandfeelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.settings.lookandfeel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiSettingsLookandfeelQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getWikiRestApiSettingsSystemInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.wiki.rest.api.settings.systemInfo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSettingsSystemInfoQueryKey>
  >({
    queryKey: getWikiRestApiSettingsSystemInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.settings.systemInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSettingsSystemInfoQueryKey>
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
      ...getWikiRestApiSettingsSystemInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSettingsSystemInfo<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.settings.systemInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSettingsSystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.settings.systemInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiSettingsSystemInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getWikiRestApiSettingsThemeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.wiki.rest.api.settings.theme.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSettingsThemeQueryKey>
  >({
    queryKey: getWikiRestApiSettingsThemeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.settings.theme.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSettingsThemeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.settings.theme.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWikiRestApiSettingsThemeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSettingsTheme<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSettingsThemeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.settings.theme.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWikiRestApiSettingsThemeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiSettingsThemeSelectedQueryKey() {
  return ['wiki', '/wiki/rest/api/settings/theme/selected'] as const
}

export function getWikiRestApiSettingsThemeSelectedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.wiki.rest.api.settings.theme.selected.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSettingsThemeSelectedQueryKey>
  >({
    queryKey: getWikiRestApiSettingsThemeSelectedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.settings.theme.selected.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSettingsThemeSelectedQueryKey>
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
      ...getWikiRestApiSettingsThemeSelectedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSettingsThemeSelected<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.settings.theme.selected.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSettingsThemeSelectedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.settings.theme.selected.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiSettingsThemeSelectedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiSettingsThemeThemeKeyQueryKey(
  params: Parameters<typeof client.wiki.rest.api.settings.theme>[0],
) {
  return ['wiki', '/wiki/rest/api/settings/theme/{themeKey}', params] as const
}

export function getWikiRestApiSettingsThemeThemeKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.settings.theme>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSettingsThemeThemeKeyQueryKey>
  >({
    queryKey: getWikiRestApiSettingsThemeThemeKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.settings
        .theme(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.settings.theme>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSettingsThemeThemeKeyQueryKey>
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
      ...getWikiRestApiSettingsThemeThemeKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSettingsThemeThemeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.settings.theme>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSettingsThemeThemeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.settings.theme>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiSettingsThemeThemeKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.wiki.rest.api.space>[0]) {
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
      const { data, error } = await client.wiki.rest.api.space(params).put(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.wiki.rest.api.space>[0]) {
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
      const { data, error } = await client.wiki.rest.api.space(params).delete(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.wiki.rest.api.space>[0]) {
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
        .space(params)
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['permission']['post']>>,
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
>(params: Parameters<typeof client.wiki.rest.api.space>[0]) {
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
        .space(params)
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.space>['permission']>[0],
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
        .space(params)
        .permission(params2)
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.space>['permission']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
) {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/settings', params] as const
}

export function getWikiRestApiSpaceSpaceKeySettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSpaceSpaceKeySettingsQueryKey>
  >({
    queryKey: getWikiRestApiSpaceSpaceKeySettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .space(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeySettingsQueryKey>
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
      ...getWikiRestApiSpaceSpaceKeySettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSpaceSpaceKeySettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeySettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiSpaceSpaceKeySettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.wiki.rest.api.space>[0]) {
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
      const { data, error } = await client.wiki.rest.api.space(params).settings.put(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
) {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/state', params] as const
}

export function getWikiRestApiSpaceSpaceKeyStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSpaceSpaceKeyStateQueryKey>
  >({
    queryKey: getWikiRestApiSpaceSpaceKeyStateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .space(params)
        .state.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeyStateQueryKey>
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
      ...getWikiRestApiSpaceSpaceKeyStateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSpaceSpaceKeyState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeyStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiSpaceSpaceKeyStateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiSpaceSpaceKeyStateSettingsQueryKey(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
) {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/state/settings', params] as const
}

export function getWikiRestApiSpaceSpaceKeyStateSettingsQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSpaceSpaceKeyStateSettingsQueryKey>
  >({
    queryKey: getWikiRestApiSpaceSpaceKeyStateSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .space(params)
        .state.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeyStateSettingsQueryKey>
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
      ...getWikiRestApiSpaceSpaceKeyStateSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSpaceSpaceKeyStateSettings<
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeyStateSettingsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiSpaceSpaceKeyStateSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiSpaceSpaceKeyStateContentQueryKey(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/state/content', params, keyArgs] as const
}

export function getWikiRestApiSpaceSpaceKeyStateContentQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSpaceSpaceKeyStateContentQueryKey>
  >({
    queryKey: getWikiRestApiSpaceSpaceKeyStateContentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .space(params)
        .state.content.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeyStateContentQueryKey>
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
      ...getWikiRestApiSpaceSpaceKeyStateContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSpaceSpaceKeyStateContent<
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeyStateContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.wiki.rest.api.space>['state']['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getWikiRestApiSpaceSpaceKeyStateContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiSpaceSpaceKeyThemeQueryKey(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
) {
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/theme', params] as const
}

export function getWikiRestApiSpaceSpaceKeyThemeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSpaceSpaceKeyThemeQueryKey>
  >({
    queryKey: getWikiRestApiSpaceSpaceKeyThemeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .space(params)
        .theme.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeyThemeQueryKey>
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
      ...getWikiRestApiSpaceSpaceKeyThemeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSpaceSpaceKeyTheme<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeyThemeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['theme']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiSpaceSpaceKeyThemeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.wiki.rest.api.space>[0]) {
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
      const { data, error } = await client.wiki.rest.api.space(params).theme.put(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.wiki.rest.api.space>[0]) {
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
      const { data, error } = await client.wiki.rest.api.space(params).theme.delete(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/watch', params, keyArgs] as const
}

export function getWikiRestApiSpaceSpaceKeyWatchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSpaceSpaceKeyWatchQueryKey>
  >({
    queryKey: getWikiRestApiSpaceSpaceKeyWatchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .space(params)
        .watch.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeyWatchQueryKey>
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
      ...getWikiRestApiSpaceSpaceKeyWatchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSpaceSpaceKeyWatch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeyWatchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['watch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiSpaceSpaceKeyWatchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiSpaceSpaceKeyLabelQueryKey(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/space/{spaceKey}/label', params, keyArgs] as const
}

export function getWikiRestApiSpaceSpaceKeyLabelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiSpaceSpaceKeyLabelQueryKey>
  >({
    queryKey: getWikiRestApiSpaceSpaceKeyLabelQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .space(params)
        .label.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeyLabelQueryKey>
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
      ...getWikiRestApiSpaceSpaceKeyLabelQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiSpaceSpaceKeyLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiSpaceSpaceKeyLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.space>['label']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiSpaceSpaceKeyLabelQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.wiki.rest.api.space>[0]) {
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
      const { data, error } = await client.wiki.rest.api.space(params).label.post(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.wiki.rest.api.space>[0]) {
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
      const { data, error } = await client.wiki.rest.api.space(params).label.delete(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.space>[0],
  options?: {
    mutation?: Omit<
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

export function getWikiRestApiTemplateBlueprintQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.wiki.rest.api.template.blueprint.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiTemplateBlueprintQueryKey>
  >({
    queryKey: getWikiRestApiTemplateBlueprintQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.template.blueprint.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiTemplateBlueprintQueryKey>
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
      ...getWikiRestApiTemplateBlueprintQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiTemplateBlueprint<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.template.blueprint.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiTemplateBlueprintQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.template.blueprint.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiTemplateBlueprintQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getWikiRestApiTemplatePageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.wiki.rest.api.template.page.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiTemplatePageQueryKey>
  >({
    queryKey: getWikiRestApiTemplatePageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.template.page.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiTemplatePageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.template.page.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWikiRestApiTemplatePageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiTemplatePage<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.template.page.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiTemplatePageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.template.page.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWikiRestApiTemplatePageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiTemplateContentTemplateIdQueryKey(
  params: Parameters<typeof client.wiki.rest.api.template>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/template/{contentTemplateId}', params, keyArgs] as const
}

export function getWikiRestApiTemplateContentTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.template>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiTemplateContentTemplateIdQueryKey>
  >({
    queryKey: getWikiRestApiTemplateContentTemplateIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .template(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.template>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiTemplateContentTemplateIdQueryKey>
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
      ...getWikiRestApiTemplateContentTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiTemplateContentTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.template>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.template>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiTemplateContentTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiTemplateContentTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.wiki.rest.api.template>[0]) {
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
      const { data, error } = await client.wiki.rest.api.template(params).delete(body, options)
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
  params: Parameters<typeof client.wiki.rest.api.template>[0],
  options?: {
    mutation?: Omit<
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

export function getWikiRestApiUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>['error'], null>,
>(options: Parameters<typeof client.wiki.rest.api.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiUserQueryKey>
  >({
    queryKey: getWikiRestApiUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.user.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWikiRestApiUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiUser<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wiki.rest.api.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWikiRestApiUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiUserAnonymousQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.user.anonymous.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/anonymous', keyArgs] as const
}

export function getWikiRestApiUserAnonymousQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.wiki.rest.api.user.anonymous.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiUserAnonymousQueryKey>
  >({
    queryKey: getWikiRestApiUserAnonymousQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.user.anonymous.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserAnonymousQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.user.anonymous.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWikiRestApiUserAnonymousQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiUserAnonymous<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.user.anonymous.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserAnonymousQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.user.anonymous.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWikiRestApiUserAnonymousQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiUserCurrentQueryKey(
  options?: Parameters<typeof client.wiki.rest.api.user.current.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/current', keyArgs] as const
}

export function getWikiRestApiUserCurrentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.wiki.rest.api.user.current.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiUserCurrentQueryKey>
  >({
    queryKey: getWikiRestApiUserCurrentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.user.current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.user.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWikiRestApiUserCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiUserCurrent<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.user.current.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wiki.rest.api.user.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWikiRestApiUserCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiUserMemberofQueryKey(
  options: Parameters<typeof client.wiki.rest.api.user.memberof.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/memberof', keyArgs] as const
}

export function getWikiRestApiUserMemberofQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.wiki.rest.api.user.memberof.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiUserMemberofQueryKey>
  >({
    queryKey: getWikiRestApiUserMemberofQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.user.memberof.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserMemberofQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.memberof.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWikiRestApiUserMemberofQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiUserMemberof<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.user.memberof.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserMemberofQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.memberof.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWikiRestApiUserMemberofQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiUserBulkQueryKey(
  options: Parameters<typeof client.wiki.rest.api.user.bulk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/bulk', keyArgs] as const
}

export function getWikiRestApiUserBulkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>['error'], null>,
>(options: Parameters<typeof client.wiki.rest.api.user.bulk.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiUserBulkQueryKey>
  >({
    queryKey: getWikiRestApiUserBulkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.user.bulk.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserBulkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.bulk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWikiRestApiUserBulkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiUserBulk<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.user.bulk.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserBulkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.bulk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWikiRestApiUserBulkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiUserWatchContentContentIdQueryKey(
  params: Parameters<typeof client.wiki.rest.api.user.watch.content>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/watch/content/{contentId}', params, keyArgs] as const
}

export function getWikiRestApiUserWatchContentContentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.content>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiUserWatchContentContentIdQueryKey>
  >({
    queryKey: getWikiRestApiUserWatchContentContentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.user.watch
        .content(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.user.watch.content>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserWatchContentContentIdQueryKey>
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
      ...getWikiRestApiUserWatchContentContentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiUserWatchContentContentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.content>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserWatchContentContentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiUserWatchContentContentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.wiki.rest.api.user.watch.content>[0]) {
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
        .content(params)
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
  params: Parameters<typeof client.wiki.rest.api.user.watch.content>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.wiki.rest.api.user.watch.content>[0]) {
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
        .content(params)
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
  params: Parameters<typeof client.wiki.rest.api.user.watch.content>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']>[0]
          options: Parameters<
            ReturnType<typeof client.wiki.rest.api.user.watch.content>['delete']
          >[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.wiki.rest.api.user.watch.label>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/watch/label/{labelName}', params, keyArgs] as const
}

export function getWikiRestApiUserWatchLabelLabelNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.label>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiUserWatchLabelLabelNameQueryKey>
  >({
    queryKey: getWikiRestApiUserWatchLabelLabelNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.user.watch
        .label(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.user.watch.label>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserWatchLabelLabelNameQueryKey>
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
      ...getWikiRestApiUserWatchLabelLabelNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiUserWatchLabelLabelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.label>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserWatchLabelLabelNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.label>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiUserWatchLabelLabelNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.wiki.rest.api.user.watch.label>[0]) {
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
        .label(params)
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
  params: Parameters<typeof client.wiki.rest.api.user.watch.label>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.wiki.rest.api.user.watch.label>[0]) {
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
        .label(params)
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
  params: Parameters<typeof client.wiki.rest.api.user.watch.label>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.wiki.rest.api.user.watch.space>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/watch/space/{spaceKey}', params, keyArgs] as const
}

export function getWikiRestApiUserWatchSpaceSpaceKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.space>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiUserWatchSpaceSpaceKeyQueryKey>
  >({
    queryKey: getWikiRestApiUserWatchSpaceSpaceKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.user.watch
        .space(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.user.watch.space>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserWatchSpaceSpaceKeyQueryKey>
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
      ...getWikiRestApiUserWatchSpaceSpaceKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiUserWatchSpaceSpaceKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user.watch.space>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserWatchSpaceSpaceKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user.watch.space>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiUserWatchSpaceSpaceKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.wiki.rest.api.user.watch.space>[0]) {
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
        .space(params)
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
  params: Parameters<typeof client.wiki.rest.api.user.watch.space>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.wiki.rest.api.user.watch.space>[0]) {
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
        .space(params)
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
  params: Parameters<typeof client.wiki.rest.api.user.watch.space>[0],
  options?: {
    mutation?: Omit<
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

export function getWikiRestApiUserEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>['error'], null>,
>(options: Parameters<typeof client.wiki.rest.api.user.email.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiUserEmailQueryKey>
  >({
    queryKey: getWikiRestApiUserEmailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.user.email.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWikiRestApiUserEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiUserEmail<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.user.email.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWikiRestApiUserEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestApiUserEmailBulkQueryKey(
  options: Parameters<typeof client.wiki.rest.api.user.email.bulk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/email/bulk', keyArgs] as const
}

export function getWikiRestApiUserEmailBulkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.wiki.rest.api.user.email.bulk.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiUserEmailBulkQueryKey>
  >({
    queryKey: getWikiRestApiUserEmailBulkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.user.email.bulk.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserEmailBulkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.email.bulk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWikiRestApiUserEmailBulkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWikiRestApiUserEmailBulk<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wiki.rest.api.user.email.bulk.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserEmailBulkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wiki.rest.api.user.email.bulk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWikiRestApiUserEmailBulkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWikiRestAtlassianConnect1AppModuleDynamicQueryKey() {
  return ['wiki', '/wiki/rest/atlassian-connect/1/app/module/dynamic'] as const
}

export function getWikiRestAtlassianConnect1AppModuleDynamicQueryOptions<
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
  options?: Parameters<
    (typeof client.wiki.rest)['atlassian-connect']['1']['app']['module']['dynamic']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getWikiRestAtlassianConnect1AppModuleDynamicQueryKey>
  >({
    queryKey: getWikiRestAtlassianConnect1AppModuleDynamicQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest['atlassian-connect'][
        '1'
      ].app.module.dynamic.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
        ReturnType<typeof getWikiRestAtlassianConnect1AppModuleDynamicQueryKey>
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
      ...getWikiRestAtlassianConnect1AppModuleDynamicQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestAtlassianConnect1AppModuleDynamic<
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
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getWikiRestAtlassianConnect1AppModuleDynamicQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestAtlassianConnect1AppModuleDynamicQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/analytics/content/{contentId}/views', params, keyArgs] as const
}

export function getWikiRestApiAnalyticsContentContentIdViewsQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiAnalyticsContentContentIdViewsQueryKey>
  >({
    queryKey: getWikiRestApiAnalyticsContentContentIdViewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.analytics
        .content(params)
        .views.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiAnalyticsContentContentIdViewsQueryKey>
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
      ...getWikiRestApiAnalyticsContentContentIdViewsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiAnalyticsContentContentIdViews<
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
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['views']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiAnalyticsContentContentIdViewsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiAnalyticsContentContentIdViewsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiAnalyticsContentContentIdViewersQueryKey(
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/analytics/content/{contentId}/viewers', params, keyArgs] as const
}

export function getWikiRestApiAnalyticsContentContentIdViewersQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: Parameters<
    ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiAnalyticsContentContentIdViewersQueryKey>
  >({
    queryKey: getWikiRestApiAnalyticsContentContentIdViewersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api.analytics
        .content(params)
        .viewers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiAnalyticsContentContentIdViewersQueryKey>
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
      ...getWikiRestApiAnalyticsContentContentIdViewersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiAnalyticsContentContentIdViewers<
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
  params: Parameters<typeof client.wiki.rest.api.analytics.content>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.wiki.rest.api.analytics.content>['viewers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiAnalyticsContentContentIdViewersQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiAnalyticsContentContentIdViewersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiUserUserIdPropertyQueryKey(
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wiki', '/wiki/rest/api/user/{userId}/property', params, keyArgs] as const
}

export function getWikiRestApiUserUserIdPropertyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  options?: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiUserUserIdPropertyQueryKey>
  >({
    queryKey: getWikiRestApiUserUserIdPropertyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .user(params)
        .property.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserUserIdPropertyQueryKey>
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
      ...getWikiRestApiUserUserIdPropertyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiUserUserIdProperty<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserUserIdPropertyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWikiRestApiUserUserIdPropertyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWikiRestApiUserUserIdPropertyKeyQueryKey(
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
) {
  return ['wiki', '/wiki/rest/api/user/{userId}/property/{key}', params, params2] as const
}

export function getWikiRestApiUserUserIdPropertyKeyQueryOptions<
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
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWikiRestApiUserUserIdPropertyKeyQueryKey>
  >({
    queryKey: getWikiRestApiUserUserIdPropertyKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wiki.rest.api
        .user(params)
        .property(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserUserIdPropertyKeyQueryKey>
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
      ...getWikiRestApiUserUserIdPropertyKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWikiRestApiUserUserIdPropertyKey<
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
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.wiki.rest.api.user>['property']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWikiRestApiUserUserIdPropertyKeyQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWikiRestApiUserUserIdPropertyKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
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
        .user(params)
        .property(params2)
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
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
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
        .user(params)
        .property(params2)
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
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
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
        .user(params)
        .property(params2)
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
  params: Parameters<typeof client.wiki.rest.api.user>[0],
  params2: Parameters<ReturnType<typeof client.wiki.rest.api.user>['property']>[0],
  options?: {
    mutation?: Omit<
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
