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

export function getApiKey() {
  return ['api'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1SystemoneMutationKey() {
  return ['v1', '/v1/systemone', 'POST'] as const
}

export function getPostV1SystemoneMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.systemone.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.systemone.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.systemone.post>[0]
      options?: Parameters<typeof client.v1.systemone.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SystemoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.systemone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Systemone<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.systemone.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.systemone.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.systemone.post>[0]
          options?: Parameters<typeof client.v1.systemone.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SystemoneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiGenerateMutationKey() {
  return ['api', '/api/generate', 'POST'] as const
}

export function getPostApiGenerateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.generate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.generate.post>[0]
      options?: Parameters<typeof client.api.generate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.generate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.generate.post>[0]
          options?: Parameters<typeof client.api.generate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiGenerateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiChatMutationKey() {
  return ['api', '/api/chat', 'POST'] as const
}

export function getPostApiChatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.chat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.chat.post>[0]
      options?: Parameters<typeof client.api.chat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.chat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiChat<
  TError = Exclude<Awaited<ReturnType<typeof client.api.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.chat.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.chat.post>[0]
          options?: Parameters<typeof client.api.chat.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiChatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiEmbedMutationKey() {
  return ['api', '/api/embed', 'POST'] as const
}

export function getPostApiEmbedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.embed.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.embed.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.embed.post>[0]
      options?: Parameters<typeof client.api.embed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEmbedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.embed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEmbed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.embed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.embed.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.embed.post>[0]
          options?: Parameters<typeof client.api.embed.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEmbedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTagsQueryKey() {
  return ['api', '/api/tags'] as const
}

export function getApiTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsQueryKey>
  >({
    queryKey: getApiTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPsQueryKey() {
  return ['api', '/api/ps'] as const
}

export function getApiPsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.ps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ps.get>>['error'], null>,
>(options?: Parameters<typeof client.api.ps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.ps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPsQueryKey>
  >({
    queryKey: getApiPsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPs<
  TData = Extract<Awaited<ReturnType<typeof client.api.ps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.ps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPs<
  TData = Extract<Awaited<ReturnType<typeof client.api.ps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.ps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiShowMutationKey() {
  return ['api', '/api/show', 'POST'] as const
}

export function getPostApiShowMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.show.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.show.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.show.post>[0]
      options?: Parameters<typeof client.api.show.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiShowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.show.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiShow<
  TError = Exclude<Awaited<ReturnType<typeof client.api.show.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.show.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.show.post>[0]
          options?: Parameters<typeof client.api.show.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiShowMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiCreateMutationKey() {
  return ['api', '/api/create', 'POST'] as const
}

export function getPostApiCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.create.post>[0]
      options?: Parameters<typeof client.api.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.create.post>[0]
          options?: Parameters<typeof client.api.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiBlobsDigestMutationKey() {
  return ['api', '/api/blobs/{digest}', 'POST'] as const
}

export function getPostApiBlobsDigestMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.blobs>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.blobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.blobs>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.blobs>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.blobs>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiBlobsDigestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.blobs(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiBlobsDigest<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.blobs>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.blobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.blobs>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.blobs>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.blobs>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiBlobsDigestMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadApiBlobsDigestQueryKey(params: Parameters<typeof client.api.blobs>[0]) {
  return ['api', '/api/blobs/{digest}', params] as const
}

export function getHeadApiBlobsDigestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.blobs>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.blobs>['head']>>['error'], null>,
>(
  params: Parameters<typeof client.api.blobs>[0],
  options?: Parameters<ReturnType<typeof client.api.blobs>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.blobs>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadApiBlobsDigestQueryKey>
  >({
    queryKey: getHeadApiBlobsDigestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .blobs(params)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadApiBlobsDigest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.blobs>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.blobs>['head']>>['error'], null>,
>(
  params: Parameters<typeof client.api.blobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.blobs>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadApiBlobsDigestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.blobs>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadApiBlobsDigestQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadApiBlobsDigest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.blobs>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.blobs>['head']>>['error'], null>,
>(
  params: Parameters<typeof client.api.blobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.blobs>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadApiBlobsDigestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.blobs>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadApiBlobsDigestQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiCopyMutationKey() {
  return ['api', '/api/copy', 'POST'] as const
}

export function getPostApiCopyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.copy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.copy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.copy.post>[0]
      options?: Parameters<typeof client.api.copy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCopy<
  TError = Exclude<Awaited<ReturnType<typeof client.api.copy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.copy.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.copy.post>[0]
          options?: Parameters<typeof client.api.copy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCopyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPullMutationKey() {
  return ['api', '/api/pull', 'POST'] as const
}

export function getPostApiPullMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pull.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pull.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pull.post>[0]
      options?: Parameters<typeof client.api.pull.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPullMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pull.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPull<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pull.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.pull.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.pull.post>[0]
          options?: Parameters<typeof client.api.pull.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPullMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPushMutationKey() {
  return ['api', '/api/push', 'POST'] as const
}

export function getPostApiPushMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.push.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.push.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.push.post>[0]
      options?: Parameters<typeof client.api.push.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.push.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPush<
  TError = Exclude<Awaited<ReturnType<typeof client.api.push.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.push.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.push.post>[0]
          options?: Parameters<typeof client.api.push.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPushMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiDeleteMutationKey() {
  return ['api', '/api/delete', 'DELETE'] as const
}

export function getDeleteApiDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.delete.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.delete.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.delete.delete>[0]
      options?: Parameters<typeof client.api.delete.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.delete.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.api.delete.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.delete.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.delete.delete>[0]
          options?: Parameters<typeof client.api.delete.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiVersionQueryKey() {
  return ['api', '/api/version'] as const
}

export function getApiVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.version.get>>['error'], null>,
>(options?: Parameters<typeof client.api.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiVersionQueryKey>
  >({
    queryKey: getApiVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiVersion<
  TData = Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiVersion<
  TData = Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUsageQueryKey(options?: Parameters<typeof client.api.usage.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/usage', keyArgs] as const
}

export function getApiUsageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.usage.get>>['error'], null>,
>(options?: Parameters<typeof client.api.usage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.usage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsageQueryKey>
  >({
    queryKey: getApiUsageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsage<
  TData = Extract<Awaited<ReturnType<typeof client.api.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsage<
  TData = Extract<Awaited<ReturnType<typeof client.api.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiBalanceQueryKey() {
  return ['api', '/api/balance'] as const
}

export function getApiBalanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.balance.get>>['error'], null>,
>(options?: Parameters<typeof client.api.balance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.balance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiBalanceQueryKey>
  >({
    queryKey: getApiBalanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.balance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiBalance<
  TData = Extract<Awaited<ReturnType<typeof client.api.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.balance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.balance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.balance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiBalanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiBalance<
  TData = Extract<Awaited<ReturnType<typeof client.api.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.balance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.balance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.balance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiBalanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
