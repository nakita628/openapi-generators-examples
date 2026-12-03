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

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getV2AdminAnalyticsQueryKey(
  options: Parameters<typeof client.v2.admin.analytics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/admin/analytics', keyArgs] as const
}

export function getV2AdminAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.admin.analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.admin.analytics.get>>['error'], null>,
>(options: Parameters<typeof client.v2.admin.analytics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.admin.analytics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AdminAnalyticsQueryKey>
  >({
    queryKey: getV2AdminAnalyticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.admin.analytics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2AdminAnalytics<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.admin.analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.admin.analytics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.admin.analytics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AdminAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.admin.analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2AdminAnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AdminAnalytics<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.admin.analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.admin.analytics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.admin.analytics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AdminAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.admin.analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2AdminAnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2AdminAnalyticsCustomTagsQueryKey(
  options: Parameters<(typeof client.v2.admin.analytics)['custom-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/admin/analytics/custom-tags', keyArgs] as const
}

export function getV2AdminAnalyticsCustomTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v2.admin.analytics)['custom-tags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AdminAnalyticsCustomTagsQueryKey>
  >({
    queryKey: getV2AdminAnalyticsCustomTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.admin.analytics['custom-tags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2AdminAnalyticsCustomTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AdminAnalyticsCustomTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2.admin.analytics)['custom-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2AdminAnalyticsCustomTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AdminAnalyticsCustomTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.admin.analytics)['custom-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AdminAnalyticsCustomTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2.admin.analytics)['custom-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2AdminAnalyticsCustomTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2AdminDeveloperKeysQueryKey() {
  return ['v2', '/v2/admin/developer-keys'] as const
}

export function getV2AdminDeveloperKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.admin)['developer-keys']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AdminDeveloperKeysQueryKey>
  >({
    queryKey: getV2AdminDeveloperKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.admin['developer-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2AdminDeveloperKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AdminDeveloperKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.admin)['developer-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AdminDeveloperKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AdminDeveloperKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AdminDeveloperKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.admin)['developer-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AdminDeveloperKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2AdminDeveloperKeysMutationKey() {
  return ['v2', '/v2/admin/developer-keys', 'POST'] as const
}

export function getPostV2AdminDeveloperKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.admin)['developer-keys']['post']>[0]
      options?: Parameters<(typeof client.v2.admin)['developer-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdminDeveloperKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.admin['developer-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdminDeveloperKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.admin)['developer-keys']['post']>[0]
          options?: Parameters<(typeof client.v2.admin)['developer-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AdminDeveloperKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2AdminDeveloperKeysDeactivateMutationKey() {
  return ['v2', '/v2/admin/developer-keys/deactivate', 'PUT'] as const
}

export function getPutV2AdminDeveloperKeysDeactivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>[0]
      options?: Parameters<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2AdminDeveloperKeysDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.admin['developer-keys'].deactivate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2AdminDeveloperKeysDeactivate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>[0]
          options?: Parameters<(typeof client.v2.admin)['developer-keys']['deactivate']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2AdminDeveloperKeysDeactivateMutationOptions<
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

export function getPutV2AdminDeveloperKeysLabelMutationKey() {
  return ['v2', '/v2/admin/developer-keys/label', 'PUT'] as const
}

export function getPutV2AdminDeveloperKeysLabelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['label']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['label']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.admin)['developer-keys']['label']['put']>[0]
      options?: Parameters<(typeof client.v2.admin)['developer-keys']['label']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2AdminDeveloperKeysLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.admin['developer-keys'].label.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2AdminDeveloperKeysLabel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['label']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['label']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.admin)['developer-keys']['label']['put']>[0]
          options?: Parameters<(typeof client.v2.admin)['developer-keys']['label']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2AdminDeveloperKeysLabelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2AdminDeveloperKeysLimitsMutationKey() {
  return ['v2', '/v2/admin/developer-keys/limits', 'PUT'] as const
}

export function getPutV2AdminDeveloperKeysLimitsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['limits']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['limits']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.admin)['developer-keys']['limits']['put']>[0]
      options?: Parameters<(typeof client.v2.admin)['developer-keys']['limits']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2AdminDeveloperKeysLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.admin['developer-keys'].limits.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2AdminDeveloperKeysLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['limits']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.admin)['developer-keys']['limits']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.admin)['developer-keys']['limits']['put']>[0]
          options?: Parameters<(typeof client.v2.admin)['developer-keys']['limits']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2AdminDeveloperKeysLimitsMutationOptions<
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

export function getPostV2TranslateMutationKey() {
  return ['v2', '/v2/translate', 'POST'] as const
}

export function getPostV2TranslateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.translate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.translate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.translate.post>[0]
      options?: Parameters<typeof client.v2.translate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TranslateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.translate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Translate<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.translate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.translate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.translate.post>[0]
          options?: Parameters<typeof client.v2.translate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TranslateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2DocumentMutationKey() {
  return ['v2', '/v2/document', 'POST'] as const
}

export function getPostV2DocumentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.document.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.document.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.document.post>[0]
      options?: Parameters<typeof client.v2.document.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.document.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Document<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.document.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.document.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.document.post>[0]
          options?: Parameters<typeof client.v2.document.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DocumentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2DocumentDocumentIdMutationKey() {
  return ['v2', '/v2/document/{document_id}', 'POST'] as const
}

export function getPostV2DocumentDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.document>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.document>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.document>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.document>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.document>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DocumentDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.document(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DocumentDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.document>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.document>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.document>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.document>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.document>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DocumentDocumentIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2DocumentDocumentIdResultMutationKey() {
  return ['v2', '/v2/document/{document_id}/result', 'POST'] as const
}

export function getPostV2DocumentDocumentIdResultMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.document>['result']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.document>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.document>['result']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.document>['result']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.document>['result']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DocumentDocumentIdResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.document(params).result.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DocumentDocumentIdResult<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.document>['result']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.document>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.document>['result']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.document>['result']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.document>['result']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DocumentDocumentIdResultMutationOptions<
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

export function getV2GlossaryLanguagePairsQueryKey() {
  return ['v2', '/v2/glossary-language-pairs'] as const
}

export function getV2GlossaryLanguagePairsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2)['glossary-language-pairs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2GlossaryLanguagePairsQueryKey>
  >({
    queryKey: getV2GlossaryLanguagePairsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['glossary-language-pairs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2GlossaryLanguagePairs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2GlossaryLanguagePairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['glossary-language-pairs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2GlossaryLanguagePairsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2GlossaryLanguagePairs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['glossary-language-pairs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2GlossaryLanguagePairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['glossary-language-pairs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2GlossaryLanguagePairsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3GlossariesQueryKey() {
  return ['v3', '/v3/glossaries'] as const
}

export function getV3GlossariesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.glossaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.glossaries.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.glossaries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.glossaries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3GlossariesQueryKey>
  >({
    queryKey: getV3GlossariesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.glossaries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Glossaries<
  TData = Extract<Awaited<ReturnType<typeof client.v3.glossaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.glossaries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.glossaries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3GlossariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.glossaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3GlossariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Glossaries<
  TData = Extract<Awaited<ReturnType<typeof client.v3.glossaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.glossaries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.glossaries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3GlossariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.glossaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3GlossariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3GlossariesMutationKey() {
  return ['v3', '/v3/glossaries', 'POST'] as const
}

export function getPostV3GlossariesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.glossaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.glossaries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.glossaries.post>[0]
      options?: Parameters<typeof client.v3.glossaries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3GlossariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.glossaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3Glossaries<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.glossaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.glossaries.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.glossaries.post>[0]
          options?: Parameters<typeof client.v3.glossaries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3GlossariesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3GlossariesGlossaryIdQueryKey(
  params: Parameters<typeof client.v3.glossaries>[0],
) {
  return ['v3', '/v3/glossaries/{glossary_id}', params] as const
}

export function getV3GlossariesGlossaryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options?: Parameters<ReturnType<typeof client.v3.glossaries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3GlossariesGlossaryIdQueryKey>
  >({
    queryKey: getV3GlossariesGlossaryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .glossaries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3GlossariesGlossaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3GlossariesGlossaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.glossaries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3GlossariesGlossaryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3GlossariesGlossaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3GlossariesGlossaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.glossaries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3GlossariesGlossaryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV3GlossariesGlossaryIdMutationKey() {
  return ['v3', '/v3/glossaries/{glossary_id}', 'DELETE'] as const
}

export function getDeleteV3GlossariesGlossaryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.glossaries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.glossaries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.glossaries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3GlossariesGlossaryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.glossaries(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3GlossariesGlossaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.glossaries>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3.glossaries>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3GlossariesGlossaryIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV3GlossariesGlossaryIdMutationKey() {
  return ['v3', '/v3/glossaries/{glossary_id}', 'PATCH'] as const
}

export function getPatchV3GlossariesGlossaryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.glossaries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.glossaries>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v3.glossaries>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV3GlossariesGlossaryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.glossaries(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV3GlossariesGlossaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.glossaries>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v3.glossaries>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV3GlossariesGlossaryIdMutationOptions<TError, TOnMutateResult>(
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

export function getV3GlossariesGlossaryIdEntriesQueryKey(
  params: Parameters<typeof client.v3.glossaries>[0],
  options: Parameters<ReturnType<typeof client.v3.glossaries>['entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/glossaries/{glossary_id}/entries', params, keyArgs] as const
}

export function getV3GlossariesGlossaryIdEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options: Parameters<ReturnType<typeof client.v3.glossaries>['entries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3GlossariesGlossaryIdEntriesQueryKey>
  >({
    queryKey: getV3GlossariesGlossaryIdEntriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .glossaries(params)
        .entries.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3GlossariesGlossaryIdEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3GlossariesGlossaryIdEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.glossaries>['entries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV3GlossariesGlossaryIdEntriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3GlossariesGlossaryIdEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['entries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3GlossariesGlossaryIdEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.glossaries>['entries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV3GlossariesGlossaryIdEntriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV3GlossariesGlossaryIdDictionariesMutationKey() {
  return ['v3', '/v3/glossaries/{glossary_id}/dictionaries', 'PUT'] as const
}

export function getPutV3GlossariesGlossaryIdDictionariesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.glossaries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV3GlossariesGlossaryIdDictionariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.glossaries(params).dictionaries.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV3GlossariesGlossaryIdDictionaries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV3GlossariesGlossaryIdDictionariesMutationOptions<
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

export function getDeleteV3GlossariesGlossaryIdDictionariesMutationKey() {
  return ['v3', '/v3/glossaries/{glossary_id}/dictionaries', 'DELETE'] as const
}

export function getDeleteV3GlossariesGlossaryIdDictionariesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.glossaries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>[0]
      options: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3GlossariesGlossaryIdDictionariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.glossaries(params).dictionaries.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3GlossariesGlossaryIdDictionaries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.glossaries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>[0]
          options: Parameters<ReturnType<typeof client.v3.glossaries>['dictionaries']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3GlossariesGlossaryIdDictionariesMutationOptions<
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

export function getV2GlossariesQueryKey() {
  return ['v2', '/v2/glossaries'] as const
}

export function getV2GlossariesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.glossaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.glossaries.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.glossaries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.glossaries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2GlossariesQueryKey>
  >({
    queryKey: getV2GlossariesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.glossaries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Glossaries<
  TData = Extract<Awaited<ReturnType<typeof client.v2.glossaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.glossaries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.glossaries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2GlossariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.glossaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2GlossariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Glossaries<
  TData = Extract<Awaited<ReturnType<typeof client.v2.glossaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.glossaries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.glossaries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2GlossariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.glossaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2GlossariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2GlossariesMutationKey() {
  return ['v2', '/v2/glossaries', 'POST'] as const
}

export function getPostV2GlossariesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.glossaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.glossaries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.glossaries.post>[0]
      options?: Parameters<typeof client.v2.glossaries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2GlossariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.glossaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Glossaries<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.glossaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.glossaries.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.glossaries.post>[0]
          options?: Parameters<typeof client.v2.glossaries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2GlossariesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2GlossariesGlossaryIdQueryKey(
  params: Parameters<typeof client.v2.glossaries>[0],
) {
  return ['v2', '/v2/glossaries/{glossary_id}', params] as const
}

export function getV2GlossariesGlossaryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.glossaries>[0],
  options?: Parameters<ReturnType<typeof client.v2.glossaries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2GlossariesGlossaryIdQueryKey>
  >({
    queryKey: getV2GlossariesGlossaryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .glossaries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2GlossariesGlossaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.glossaries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2GlossariesGlossaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.glossaries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2GlossariesGlossaryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2GlossariesGlossaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.glossaries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2GlossariesGlossaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.glossaries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2GlossariesGlossaryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2GlossariesGlossaryIdMutationKey() {
  return ['v2', '/v2/glossaries/{glossary_id}', 'DELETE'] as const
}

export function getDeleteV2GlossariesGlossaryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.glossaries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.glossaries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.glossaries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2GlossariesGlossaryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.glossaries(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2GlossariesGlossaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.glossaries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.glossaries>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.glossaries>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2GlossariesGlossaryIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2GlossariesGlossaryIdEntriesQueryKey(
  params: Parameters<typeof client.v2.glossaries>[0],
) {
  return ['v2', '/v2/glossaries/{glossary_id}/entries', params] as const
}

export function getV2GlossariesGlossaryIdEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.glossaries>[0],
  options?: Parameters<ReturnType<typeof client.v2.glossaries>['entries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2GlossariesGlossaryIdEntriesQueryKey>
  >({
    queryKey: getV2GlossariesGlossaryIdEntriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .glossaries(params)
        .entries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2GlossariesGlossaryIdEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.glossaries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2GlossariesGlossaryIdEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.glossaries>['entries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2GlossariesGlossaryIdEntriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2GlossariesGlossaryIdEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.glossaries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.glossaries>['entries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2GlossariesGlossaryIdEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.glossaries>['entries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2GlossariesGlossaryIdEntriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2WriteRephraseMutationKey() {
  return ['v2', '/v2/write/rephrase', 'POST'] as const
}

export function getPostV2WriteRephraseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.write.rephrase.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.write.rephrase.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.write.rephrase.post>[0]
      options?: Parameters<typeof client.v2.write.rephrase.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WriteRephraseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.write.rephrase.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WriteRephrase<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.write.rephrase.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.write.rephrase.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.write.rephrase.post>[0]
          options?: Parameters<typeof client.v2.write.rephrase.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2WriteRephraseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2WriteCorrectMutationKey() {
  return ['v2', '/v2/write/correct', 'POST'] as const
}

export function getPostV2WriteCorrectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.write.correct.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.write.correct.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.write.correct.post>[0]
      options?: Parameters<typeof client.v2.write.correct.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WriteCorrectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.write.correct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WriteCorrect<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.write.correct.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.write.correct.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.write.correct.post>[0]
          options?: Parameters<typeof client.v2.write.correct.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2WriteCorrectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UsageQueryKey() {
  return ['v2', '/v2/usage'] as const
}

export function getV2UsageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.usage.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.usage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.usage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UsageQueryKey>
  >({
    queryKey: getV2UsageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Usage<
  TData = Extract<Awaited<ReturnType<typeof client.v2.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Usage<
  TData = Extract<Awaited<ReturnType<typeof client.v2.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LanguagesQueryKey(options?: Parameters<typeof client.v2.languages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/languages', keyArgs] as const
}

export function getV2LanguagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.languages.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.languages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.languages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LanguagesQueryKey>
  >({
    queryKey: getV2LanguagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Languages<
  TData = Extract<Awaited<ReturnType<typeof client.v2.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Languages<
  TData = Extract<Awaited<ReturnType<typeof client.v2.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3SpokenTermsQueryKey() {
  return ['v3', '/v3/spoken-terms'] as const
}

export function getV3SpokenTermsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v3)['spoken-terms']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3SpokenTermsQueryKey>
  >({
    queryKey: getV3SpokenTermsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3['spoken-terms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3SpokenTerms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SpokenTermsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['spoken-terms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3SpokenTermsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3SpokenTerms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3)['spoken-terms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SpokenTermsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['spoken-terms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3SpokenTermsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3SpokenTermsMutationKey() {
  return ['v3', '/v3/spoken-terms', 'POST'] as const
}

export function getPostV3SpokenTermsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v3)['spoken-terms']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['spoken-terms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v3)['spoken-terms']['post']>[0]
      options?: Parameters<(typeof client.v3)['spoken-terms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3SpokenTermsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3['spoken-terms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3SpokenTerms<
  TError = Exclude<Awaited<ReturnType<(typeof client.v3)['spoken-terms']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3)['spoken-terms']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v3)['spoken-terms']['post']>[0]
          options?: Parameters<(typeof client.v3)['spoken-terms']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3SpokenTermsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3SpokenTermsSpokenTermsIdQueryKey(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
) {
  return ['v3', '/v3/spoken-terms/{spoken_terms_id}', params] as const
}

export function getV3SpokenTermsSpokenTermsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3SpokenTermsSpokenTermsIdQueryKey>
  >({
    queryKey: getV3SpokenTermsSpokenTermsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3['spoken-terms'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3SpokenTermsSpokenTermsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SpokenTermsSpokenTermsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3SpokenTermsSpokenTermsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3SpokenTermsSpokenTermsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SpokenTermsSpokenTermsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3SpokenTermsSpokenTermsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV3SpokenTermsSpokenTermsIdMutationKey() {
  return ['v3', '/v3/spoken-terms/{spoken_terms_id}', 'DELETE'] as const
}

export function getDeleteV3SpokenTermsSpokenTermsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v3)['spoken-terms']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3SpokenTermsSpokenTermsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3['spoken-terms'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3SpokenTermsSpokenTermsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3SpokenTermsSpokenTermsIdMutationOptions<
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

export function getPatchV3SpokenTermsSpokenTermsIdMutationKey() {
  return ['v3', '/v3/spoken-terms/{spoken_terms_id}', 'PATCH'] as const
}

export function getPatchV3SpokenTermsSpokenTermsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v3)['spoken-terms']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV3SpokenTermsSpokenTermsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3['spoken-terms'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV3SpokenTermsSpokenTermsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV3SpokenTermsSpokenTermsIdMutationOptions<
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

export function getV3SpokenTermsSpokenTermsIdEntriesQueryKey(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/spoken-terms/{spoken_terms_id}/entries', params, keyArgs] as const
}

export function getV3SpokenTermsSpokenTermsIdEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3SpokenTermsSpokenTermsIdEntriesQueryKey>
  >({
    queryKey: getV3SpokenTermsSpokenTermsIdEntriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3['spoken-terms'](params).entries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3SpokenTermsSpokenTermsIdEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SpokenTermsSpokenTermsIdEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV3SpokenTermsSpokenTermsIdEntriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3SpokenTermsSpokenTermsIdEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SpokenTermsSpokenTermsIdEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['entries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV3SpokenTermsSpokenTermsIdEntriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV3SpokenTermsSpokenTermsIdTermListsMutationKey() {
  return ['v3', '/v3/spoken-terms/{spoken_terms_id}/term-lists', 'PUT'] as const
}

export function getPutV3SpokenTermsSpokenTermsIdTermListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v3)['spoken-terms']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV3SpokenTermsSpokenTermsIdTermListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3['spoken-terms'](params)['term-lists'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV3SpokenTermsSpokenTermsIdTermLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['put']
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
  const mutationDefaults = getPutV3SpokenTermsSpokenTermsIdTermListsMutationOptions<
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

export function getDeleteV3SpokenTermsSpokenTermsIdTermListsMutationKey() {
  return ['v3', '/v3/spoken-terms/{spoken_terms_id}/term-lists', 'DELETE'] as const
}

export function getDeleteV3SpokenTermsSpokenTermsIdTermListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v3)['spoken-terms']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']>[0]
      options: Parameters<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3SpokenTermsSpokenTermsIdTermListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3['spoken-terms'](params)['term-lists'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3SpokenTermsSpokenTermsIdTermLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v3)['spoken-terms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.v3)['spoken-terms']>['term-lists']['delete']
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
  const mutationDefaults = getDeleteV3SpokenTermsSpokenTermsIdTermListsMutationOptions<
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

export function getV3LanguagesResourcesQueryKey() {
  return ['v3', '/v3/languages/resources'] as const
}

export function getV3LanguagesResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.languages.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.languages.resources.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.languages.resources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.languages.resources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3LanguagesResourcesQueryKey>
  >({
    queryKey: getV3LanguagesResourcesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.languages.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3LanguagesResources<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.languages.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.languages.resources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.languages.resources.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3LanguagesResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.languages.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3LanguagesResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3LanguagesResources<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.languages.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.languages.resources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.languages.resources.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3LanguagesResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.languages.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3LanguagesResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3LanguagesQueryKey(options: Parameters<typeof client.v3.languages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/languages', keyArgs] as const
}

export function getV3LanguagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.languages.get>>['error'], null>,
>(options: Parameters<typeof client.v3.languages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.languages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3LanguagesQueryKey>
  >({
    queryKey: getV3LanguagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.languages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Languages<
  TData = Extract<Awaited<ReturnType<typeof client.v3.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.languages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3LanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v3.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV3LanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Languages<
  TData = Extract<Awaited<ReturnType<typeof client.v3.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.languages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3LanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v3.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV3LanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3TranslationMemoriesQueryKey(
  options?: Parameters<typeof client.v3.translation_memories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/translation_memories', keyArgs] as const
}

export function getV3TranslationMemoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.translation_memories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.translation_memories.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.translation_memories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v3.translation_memories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3TranslationMemoriesQueryKey>
  >({
    queryKey: getV3TranslationMemoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.translation_memories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3TranslationMemories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.translation_memories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.translation_memories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.translation_memories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TranslationMemoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.translation_memories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3TranslationMemoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3TranslationMemories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.translation_memories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.translation_memories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.translation_memories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TranslationMemoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.translation_memories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3TranslationMemoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3TranslationMemoriesImportMutationKey() {
  return ['v3', '/v3/translation_memories/import', 'POST'] as const
}

export function getPostV3TranslationMemoriesImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.translation_memories.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v3.translation_memories.import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v3.translation_memories.import.post>[0]
      options?: Parameters<typeof client.v3.translation_memories.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3TranslationMemoriesImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.translation_memories.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3TranslationMemoriesImport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.translation_memories.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.translation_memories.import.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v3.translation_memories.import.post>[0]
          options?: Parameters<typeof client.v3.translation_memories.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3TranslationMemoriesImportMutationOptions<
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

export function getV3TranslationMemoriesJobsJobIdQueryKey(
  params: Parameters<typeof client.v3.translation_memories.jobs>[0],
) {
  return ['v3', '/v3/translation_memories/jobs/{job_id}', params] as const
}

export function getV3TranslationMemoriesJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories.jobs>[0],
  options?: Parameters<ReturnType<typeof client.v3.translation_memories.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3TranslationMemoriesJobsJobIdQueryKey>
  >({
    queryKey: getV3TranslationMemoriesJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.translation_memories
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3TranslationMemoriesJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TranslationMemoriesJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.translation_memories.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3TranslationMemoriesJobsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3TranslationMemoriesJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TranslationMemoriesJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.translation_memories.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3TranslationMemoriesJobsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3TranslationMemoriesTranslationMemoryIdQueryKey(
  params: Parameters<typeof client.v3.translation_memories>[0],
) {
  return ['v3', '/v3/translation_memories/{translation_memory_id}', params] as const
}

export function getV3TranslationMemoriesTranslationMemoryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: Parameters<ReturnType<typeof client.v3.translation_memories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3TranslationMemoriesTranslationMemoryIdQueryKey>
  >({
    queryKey: getV3TranslationMemoriesTranslationMemoryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .translation_memories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3TranslationMemoriesTranslationMemoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TranslationMemoriesTranslationMemoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.translation_memories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3TranslationMemoriesTranslationMemoryIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3TranslationMemoriesTranslationMemoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TranslationMemoriesTranslationMemoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.translation_memories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3TranslationMemoriesTranslationMemoryIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV3TranslationMemoriesTranslationMemoryIdMutationKey() {
  return ['v3', '/v3/translation_memories/{translation_memory_id}', 'DELETE'] as const
}

export function getDeleteV3TranslationMemoriesTranslationMemoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.translation_memories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.translation_memories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.translation_memories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3TranslationMemoriesTranslationMemoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.translation_memories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3TranslationMemoriesTranslationMemoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.translation_memories>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3.translation_memories>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3TranslationMemoriesTranslationMemoryIdMutationOptions<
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

export function getV3TranslationMemoriesTranslationMemoryIdSegmentsQueryKey(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: Parameters<ReturnType<typeof client.v3.translation_memories>['segments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/translation_memories/{translation_memory_id}/segments',
    params,
    keyArgs,
  ] as const
}

export function getV3TranslationMemoriesTranslationMemoryIdSegmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: Parameters<ReturnType<typeof client.v3.translation_memories>['segments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3TranslationMemoriesTranslationMemoryIdSegmentsQueryKey>
  >({
    queryKey: getV3TranslationMemoriesTranslationMemoryIdSegmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .translation_memories(params)
        .segments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3TranslationMemoriesTranslationMemoryIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TranslationMemoriesTranslationMemoryIdSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.translation_memories>['segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3TranslationMemoriesTranslationMemoryIdSegmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3TranslationMemoriesTranslationMemoryIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['segments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TranslationMemoriesTranslationMemoryIdSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.translation_memories>['segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3TranslationMemoriesTranslationMemoryIdSegmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV3TranslationMemoriesTranslationMemoryIdExportMutationKey() {
  return ['v3', '/v3/translation_memories/{translation_memory_id}/export', 'POST'] as const
}

export function getPostV3TranslationMemoriesTranslationMemoryIdExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.translation_memories>['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.translation_memories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.translation_memories>['export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.translation_memories>['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3TranslationMemoriesTranslationMemoryIdExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .translation_memories(params)
        .export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3TranslationMemoriesTranslationMemoryIdExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.translation_memories>['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.translation_memories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.translation_memories>['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.translation_memories>['export']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v3.translation_memories>['export']['post']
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
  const mutationDefaults = getPostV3TranslationMemoriesTranslationMemoryIdExportMutationOptions<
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

export function getV3StyleProfilesQueryKey(
  options?: Parameters<typeof client.v3.style_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/style_profiles', keyArgs] as const
}

export function getV3StyleProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.style_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_profiles.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.style_profiles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.style_profiles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3StyleProfilesQueryKey>
  >({
    queryKey: getV3StyleProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.style_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3StyleProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.style_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.style_profiles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3StyleProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.style_profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3StyleProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3StyleProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.style_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.style_profiles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3StyleProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.style_profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3StyleProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3StyleProfilesMutationKey() {
  return ['v3', '/v3/style_profiles', 'POST'] as const
}

export function getPostV3StyleProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.style_profiles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.style_profiles.post>[0]
      options?: Parameters<typeof client.v3.style_profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3StyleProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.style_profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3StyleProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.style_profiles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.style_profiles.post>[0]
          options?: Parameters<typeof client.v3.style_profiles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3StyleProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3StyleProfilesStyleProfileIdQueryKey(
  params: Parameters<typeof client.v3.style_profiles>[0],
) {
  return ['v3', '/v3/style_profiles/{style_profile_id}', params] as const
}

export function getV3StyleProfilesStyleProfileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_profiles>[0],
  options?: Parameters<ReturnType<typeof client.v3.style_profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3StyleProfilesStyleProfileIdQueryKey>
  >({
    queryKey: getV3StyleProfilesStyleProfileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .style_profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3StyleProfilesStyleProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_profiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3StyleProfilesStyleProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.style_profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3StyleProfilesStyleProfileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3StyleProfilesStyleProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_profiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3StyleProfilesStyleProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.style_profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3StyleProfilesStyleProfileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV3StyleProfilesStyleProfileIdMutationKey() {
  return ['v3', '/v3/style_profiles/{style_profile_id}', 'DELETE'] as const
}

export function getDeleteV3StyleProfilesStyleProfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.style_profiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.style_profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.style_profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3StyleProfilesStyleProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.style_profiles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3StyleProfilesStyleProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.style_profiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.style_profiles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3.style_profiles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3StyleProfilesStyleProfileIdMutationOptions<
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

export function getPatchV3StyleProfilesStyleProfileIdMutationKey() {
  return ['v3', '/v3/style_profiles/{style_profile_id}', 'PATCH'] as const
}

export function getPatchV3StyleProfilesStyleProfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.style_profiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.style_profiles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v3.style_profiles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV3StyleProfilesStyleProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.style_profiles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV3StyleProfilesStyleProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.style_profiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.style_profiles>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.style_profiles>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v3.style_profiles>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV3StyleProfilesStyleProfileIdMutationOptions<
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

export function getV3StyleRulesQueryKey(options?: Parameters<typeof client.v3.style_rules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/style_rules', keyArgs] as const
}

export function getV3StyleRulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.style_rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_rules.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.style_rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.style_rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3StyleRulesQueryKey>
  >({
    queryKey: getV3StyleRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.style_rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3StyleRules<
  TData = Extract<Awaited<ReturnType<typeof client.v3.style_rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.style_rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3StyleRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.style_rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3StyleRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3StyleRules<
  TData = Extract<Awaited<ReturnType<typeof client.v3.style_rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.style_rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3StyleRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.style_rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3StyleRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3StyleRulesMutationKey() {
  return ['v3', '/v3/style_rules', 'POST'] as const
}

export function getPostV3StyleRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.style_rules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.style_rules.post>[0]
      options?: Parameters<typeof client.v3.style_rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3StyleRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.style_rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3StyleRules<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.style_rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.style_rules.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.style_rules.post>[0]
          options?: Parameters<typeof client.v3.style_rules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3StyleRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3StyleRulesStyleIdQueryKey(
  params: Parameters<typeof client.v3.style_rules>[0],
) {
  return ['v3', '/v3/style_rules/{style_id}', params] as const
}

export function getV3StyleRulesStyleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  options?: Parameters<ReturnType<typeof client.v3.style_rules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3StyleRulesStyleIdQueryKey>
  >({
    queryKey: getV3StyleRulesStyleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .style_rules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3StyleRulesStyleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3StyleRulesStyleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.style_rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3StyleRulesStyleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3StyleRulesStyleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3StyleRulesStyleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.style_rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3StyleRulesStyleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV3StyleRulesStyleIdMutationKey() {
  return ['v3', '/v3/style_rules/{style_id}', 'DELETE'] as const
}

export function getDeleteV3StyleRulesStyleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.style_rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.style_rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.style_rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3StyleRulesStyleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.style_rules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3StyleRulesStyleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.style_rules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3.style_rules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3StyleRulesStyleIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV3StyleRulesStyleIdMutationKey() {
  return ['v3', '/v3/style_rules/{style_id}', 'PATCH'] as const
}

export function getPatchV3StyleRulesStyleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.style_rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.style_rules>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v3.style_rules>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV3StyleRulesStyleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.style_rules(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV3StyleRulesStyleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.style_rules>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v3.style_rules>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV3StyleRulesStyleIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutV3StyleRulesStyleIdConfiguredRulesMutationKey() {
  return ['v3', '/v3/style_rules/{style_id}/configured_rules', 'PUT'] as const
}

export function getPutV3StyleRulesStyleIdConfiguredRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.style_rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV3StyleRulesStyleIdConfiguredRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .style_rules(params)
        .configured_rules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV3StyleRulesStyleIdConfiguredRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.style_rules>['configured_rules']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v3.style_rules>['configured_rules']['put']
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
  const mutationDefaults = getPutV3StyleRulesStyleIdConfiguredRulesMutationOptions<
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

export function getPostV3StyleRulesStyleIdCustomInstructionsMutationKey() {
  return ['v3', '/v3/style_rules/{style_id}/custom_instructions', 'POST'] as const
}

export function getPostV3StyleRulesStyleIdCustomInstructionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.style_rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3StyleRulesStyleIdCustomInstructionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .style_rules(params)
        .custom_instructions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3StyleRulesStyleIdCustomInstructions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v3.style_rules>['custom_instructions']['post']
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
  const mutationDefaults = getPostV3StyleRulesStyleIdCustomInstructionsMutationOptions<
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

export function getV3StyleRulesStyleIdCustomInstructionsInstructionIdQueryKey(
  params: Parameters<typeof client.v3.style_rules>[0],
  params2: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']>[0],
) {
  return [
    'v3',
    '/v3/style_rules/{style_id}/custom_instructions/{instruction_id}',
    params,
    params2,
  ] as const
}

export function getV3StyleRulesStyleIdCustomInstructionsInstructionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  params2: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3StyleRulesStyleIdCustomInstructionsInstructionIdQueryKey>
  >({
    queryKey: getV3StyleRulesStyleIdCustomInstructionsInstructionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .style_rules(params)
        .custom_instructions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3StyleRulesStyleIdCustomInstructionsInstructionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  params2: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3StyleRulesStyleIdCustomInstructionsInstructionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3StyleRulesStyleIdCustomInstructionsInstructionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3StyleRulesStyleIdCustomInstructionsInstructionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  params2: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3StyleRulesStyleIdCustomInstructionsInstructionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3StyleRulesStyleIdCustomInstructionsInstructionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV3StyleRulesStyleIdCustomInstructionsInstructionIdMutationKey() {
  return ['v3', '/v3/style_rules/{style_id}/custom_instructions/{instruction_id}', 'PUT'] as const
}

export function getPutV3StyleRulesStyleIdCustomInstructionsInstructionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  params2: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV3StyleRulesStyleIdCustomInstructionsInstructionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .style_rules(params)
        .custom_instructions(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV3StyleRulesStyleIdCustomInstructionsInstructionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  params2: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['put']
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
  const mutationDefaults = getPutV3StyleRulesStyleIdCustomInstructionsInstructionIdMutationOptions<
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

export function getDeleteV3StyleRulesStyleIdCustomInstructionsInstructionIdMutationKey() {
  return [
    'v3',
    '/v3/style_rules/{style_id}/custom_instructions/{instruction_id}',
    'DELETE',
  ] as const
}

export function getDeleteV3StyleRulesStyleIdCustomInstructionsInstructionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  params2: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3StyleRulesStyleIdCustomInstructionsInstructionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .style_rules(params)
        .custom_instructions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3StyleRulesStyleIdCustomInstructionsInstructionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.style_rules>[0],
  params2: Parameters<ReturnType<typeof client.v3.style_rules>['custom_instructions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v3.style_rules>['custom_instructions']>['delete']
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
    getDeleteV3StyleRulesStyleIdCustomInstructionsInstructionIdMutationOptions<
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

export function getV3VoiceRealtimeQueryKey(
  options: Parameters<typeof client.v3.voice.realtime.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/voice/realtime', keyArgs] as const
}

export function getV3VoiceRealtimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.voice.realtime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.voice.realtime.get>>['error'], null>,
>(options: Parameters<typeof client.v3.voice.realtime.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.voice.realtime.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3VoiceRealtimeQueryKey>
  >({
    queryKey: getV3VoiceRealtimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.voice.realtime.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3VoiceRealtime<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.voice.realtime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.voice.realtime.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.voice.realtime.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3VoiceRealtimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v3.voice.realtime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV3VoiceRealtimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3VoiceRealtime<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.voice.realtime.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.voice.realtime.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.voice.realtime.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3VoiceRealtimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v3.voice.realtime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV3VoiceRealtimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3VoiceRealtimeMutationKey() {
  return ['v3', '/v3/voice/realtime', 'POST'] as const
}

export function getPostV3VoiceRealtimeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.voice.realtime.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.voice.realtime.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.voice.realtime.post>[0]
      options?: Parameters<typeof client.v3.voice.realtime.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3VoiceRealtimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.voice.realtime.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3VoiceRealtime<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.voice.realtime.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.voice.realtime.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.voice.realtime.post>[0]
          options?: Parameters<typeof client.v3.voice.realtime.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3VoiceRealtimeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1JobsVoiceTranslateMutationKey() {
  return ['v1', '/v1/jobs/voice/translate', 'POST'] as const
}

export function getPostV1JobsVoiceTranslateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.voice.translate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.voice.translate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.jobs.voice.translate.post>[0]
      options?: Parameters<typeof client.v1.jobs.voice.translate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JobsVoiceTranslateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jobs.voice.translate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1JobsVoiceTranslate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.voice.translate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.jobs.voice.translate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.jobs.voice.translate.post>[0]
          options?: Parameters<typeof client.v1.jobs.voice.translate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1JobsVoiceTranslateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1JobsVoiceTranslateJobIdQueryKey(
  params: Parameters<typeof client.v1.jobs.voice.translate>[0],
  options?: Parameters<ReturnType<typeof client.v1.jobs.voice.translate>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/jobs/voice/translate/{job_id}', params, keyArgs] as const
}

export function getV1JobsVoiceTranslateJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.jobs.voice.translate>[0],
  options?: Parameters<ReturnType<typeof client.v1.jobs.voice.translate>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1JobsVoiceTranslateJobIdQueryKey>
  >({
    queryKey: getV1JobsVoiceTranslateJobIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.jobs.voice
        .translate(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1JobsVoiceTranslateJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.jobs.voice.translate>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1JobsVoiceTranslateJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.jobs.voice.translate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1JobsVoiceTranslateJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1JobsVoiceTranslateJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.jobs.voice.translate>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.jobs.voice.translate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1JobsVoiceTranslateJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.jobs.voice.translate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1JobsVoiceTranslateJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1QualityEvaluationsJobIdQueryKey(
  params: Parameters<(typeof client.v1)['quality-evaluations']>[0],
) {
  return ['v1', '/v1/quality-evaluations/{job_id}', params] as const
}

export function getV1QualityEvaluationsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['quality-evaluations']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1QualityEvaluationsJobIdQueryKey>
  >({
    queryKey: getV1QualityEvaluationsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['quality-evaluations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1QualityEvaluationsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['quality-evaluations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1QualityEvaluationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1QualityEvaluationsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1QualityEvaluationsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['quality-evaluations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1QualityEvaluationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['quality-evaluations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1QualityEvaluationsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
