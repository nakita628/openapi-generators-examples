import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostV1Systemone<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.systemone.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.systemone.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.systemone.post>[0]
            options?: Parameters<typeof client.v1.systemone.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1SystemoneMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.generate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.generate.post>[0]
            options?: Parameters<typeof client.api.generate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiGenerateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiChat<
  TError = Exclude<Awaited<ReturnType<typeof client.api.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.chat.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.chat.post>[0]
            options?: Parameters<typeof client.api.chat.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiChatMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiEmbed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.embed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.embed.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.embed.post>[0]
            options?: Parameters<typeof client.api.embed.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiEmbedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPs<
  TData = Extract<Awaited<ReturnType<typeof client.api.ps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ps.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.ps.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ps.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiShow<
  TError = Exclude<Awaited<ReturnType<typeof client.api.show.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.show.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.show.post>[0]
            options?: Parameters<typeof client.api.show.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiShowMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.create.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.create.post>[0]
            options?: Parameters<typeof client.api.create.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiBlobsDigest<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.blobs>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.blobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiBlobsDigestMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createHeadApiBlobsDigest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.blobs>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.blobs>['head']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.blobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.blobs>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadApiBlobsDigestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.blobs>['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadApiBlobsDigestQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiCopy<
  TError = Exclude<Awaited<ReturnType<typeof client.api.copy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.copy.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.copy.post>[0]
            options?: Parameters<typeof client.api.copy.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCopyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiPull<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pull.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.pull.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.pull.post>[0]
            options?: Parameters<typeof client.api.pull.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPullMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiPush<
  TError = Exclude<Awaited<ReturnType<typeof client.api.push.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.push.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.push.post>[0]
            options?: Parameters<typeof client.api.push.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPushMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.api.delete.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.delete.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.delete.delete>[0]
            options?: Parameters<typeof client.api.delete.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createApiVersion<
  TData = Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.version.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.version.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiUsage<
  TData = Extract<Awaited<ReturnType<typeof client.api.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.usage.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.usage.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiUsageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.usage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUsageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiBalance<
  TData = Extract<Awaited<ReturnType<typeof client.api.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.balance.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.balance.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiBalanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.balance.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBalanceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
