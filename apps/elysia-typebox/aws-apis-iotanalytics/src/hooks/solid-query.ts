import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getChannelsKey() {
  return ['channels'] as const
}

export function getDatasetsKey() {
  return ['datasets'] as const
}

export function getDatastoresKey() {
  return ['datastores'] as const
}

export function getLoggingKey() {
  return ['logging'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getPipelineactivitiesKey() {
  return ['pipelineactivities'] as const
}

export function getPipelinesKey() {
  return ['pipelines'] as const
}

export function getTagsResourceArnKey() {
  return ['tags#resourceArn'] as const
}

export function getTagsResourceArnTagKeysKey() {
  return ['tags#resourceArn&tagKeys'] as const
}

export function getPostMessagesBatchMutationKey() {
  return ['messages', '/messages/batch', 'POST'] as const
}

export function getPostMessagesBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.batch.post>[0]
      options?: Parameters<typeof client.messages.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.messages.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.messages.batch.post>[0]
            options?: Parameters<typeof client.messages.batch.post>[1]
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
    const mutationDefaults = getPostMessagesBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePipelinesPipelineNameReprocessingReprocessingIdMutationKey() {
  return ['pipelines', '/pipelines/{pipelineName}/reprocessing/{reprocessingId}', 'DELETE'] as const
}

export function getDeletePipelinesPipelineNameReprocessingReprocessingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pipelines>['reprocessing']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pipelines>[0],
  params2: Parameters<ReturnType<typeof client.pipelines>['reprocessing']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.pipelines>['reprocessing']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.pipelines>['reprocessing']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.pipelines>['reprocessing']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePipelinesPipelineNameReprocessingReprocessingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .pipelines(params)
        .reprocessing(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePipelinesPipelineNameReprocessingReprocessingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pipelines>['reprocessing']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.pipelines>[0],
  params2: () => Parameters<ReturnType<typeof client.pipelines>['reprocessing']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.pipelines>['reprocessing']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.pipelines>['reprocessing']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.pipelines>['reprocessing']>['delete']
            >[1]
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
    const mutationDefaults =
      getDeletePipelinesPipelineNameReprocessingReprocessingIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getChannelsQueryKey(options?: Parameters<typeof client.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels', keyArgs] as const
}

export function getChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(options?: Parameters<typeof client.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsQueryKey>
  >({
    queryKey: getChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChannels<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.channels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChannelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostChannelsMutationKey() {
  return ['channels', '/channels', 'POST'] as const
}

export function getPostChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.post>[0]
      options?: Parameters<typeof client.channels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.channels.post>[0]
            options?: Parameters<typeof client.channels.post>[1]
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
    const mutationDefaults = getPostChannelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDatasetsQueryKey(options?: Parameters<typeof client.datasets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datasets', '/datasets', keyArgs] as const
}

export function getDatasetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.get>>['error'], null>,
>(options?: Parameters<typeof client.datasets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsQueryKey>
  >({
    queryKey: getDatasetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDatasets<
  TData = Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDatasetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDatasetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDatasetsMutationKey() {
  return ['datasets', '/datasets', 'POST'] as const
}

export function getPostDatasetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datasets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datasets.post>[0]
      options?: Parameters<typeof client.datasets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.datasets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.datasets.post>[0]
            options?: Parameters<typeof client.datasets.post>[1]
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
    const mutationDefaults = getPostDatasetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDatasetsDatasetNameContentQueryKey(
  params: Parameters<typeof client.datasets>[0],
  options?: Parameters<ReturnType<typeof client.datasets>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datasets', '/datasets/{datasetName}/content', params, keyArgs] as const
}

export function getDatasetsDatasetNameContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: Parameters<ReturnType<typeof client.datasets>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsDatasetNameContentQueryKey>
  >({
    queryKey: getDatasetsDatasetNameContentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datasets(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDatasetsDatasetNameContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.datasets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDatasetsDatasetNameContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasets>['content']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDatasetsDatasetNameContentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostDatasetsDatasetNameContentMutationKey() {
  return ['datasets', '/datasets/{datasetName}/content', 'POST'] as const
}

export function getPostDatasetsDatasetNameContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.datasets>['content']['post']>[0]
      options?: Parameters<ReturnType<typeof client.datasets>['content']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasetsDatasetNameContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasets(params).content.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDatasetsDatasetNameContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.datasets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.datasets>['content']['post']>[0]
            options?: Parameters<ReturnType<typeof client.datasets>['content']['post']>[1]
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
    const mutationDefaults = getPostDatasetsDatasetNameContentMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDatasetsDatasetNameContentMutationKey() {
  return ['datasets', '/datasets/{datasetName}/content', 'DELETE'] as const
}

export function getDeleteDatasetsDatasetNameContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.datasets>['content']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.datasets>['content']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasetsDatasetNameContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasets(params).content.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDatasetsDatasetNameContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.datasets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasets>['content']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.datasets>['content']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.datasets>['content']['delete']>[1]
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
    const mutationDefaults = getDeleteDatasetsDatasetNameContentMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDatastoresQueryKey(options?: Parameters<typeof client.datastores.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datastores', '/datastores', keyArgs] as const
}

export function getDatastoresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.datastores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datastores.get>>['error'], null>,
>(options?: Parameters<typeof client.datastores.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.datastores.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatastoresQueryKey>
  >({
    queryKey: getDatastoresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datastores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDatastores<
  TData = Extract<Awaited<ReturnType<typeof client.datastores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datastores.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.datastores.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDatastoresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datastores.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDatastoresQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDatastoresMutationKey() {
  return ['datastores', '/datastores', 'POST'] as const
}

export function getPostDatastoresMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datastores.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datastores.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datastores.post>[0]
      options?: Parameters<typeof client.datastores.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatastoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datastores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDatastores<
  TError = Exclude<Awaited<ReturnType<typeof client.datastores.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.datastores.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.datastores.post>[0]
            options?: Parameters<typeof client.datastores.post>[1]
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
    const mutationDefaults = getPostDatastoresMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPipelinesQueryKey(options?: Parameters<typeof client.pipelines.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pipelines', '/pipelines', keyArgs] as const
}

export function getPipelinesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pipelines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pipelines.get>>['error'], null>,
>(options?: Parameters<typeof client.pipelines.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pipelines.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPipelinesQueryKey>
  >({
    queryKey: getPipelinesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pipelines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPipelines<
  TData = Extract<Awaited<ReturnType<typeof client.pipelines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pipelines.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.pipelines.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPipelinesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pipelines.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPipelinesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPipelinesMutationKey() {
  return ['pipelines', '/pipelines', 'POST'] as const
}

export function getPostPipelinesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pipelines.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pipelines.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pipelines.post>[0]
      options?: Parameters<typeof client.pipelines.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPipelinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pipelines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPipelines<
  TError = Exclude<Awaited<ReturnType<typeof client.pipelines.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pipelines.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pipelines.post>[0]
            options?: Parameters<typeof client.pipelines.post>[1]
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
    const mutationDefaults = getPostPipelinesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getChannelsChannelNameQueryKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channelName}', params, keyArgs] as const
}

export function getChannelsChannelNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelNameQueryKey>
  >({
    queryKey: getChannelsChannelNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutChannelsChannelNameMutationKey() {
  return ['channels', '/channels/{channelName}', 'PUT'] as const
}

export function getPutChannelsChannelNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['put']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutChannelsChannelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.channels>['put']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['put']>[1]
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
    const mutationDefaults = getPutChannelsChannelNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteChannelsChannelNameMutationKey() {
  return ['channels', '/channels/{channelName}', 'DELETE'] as const
}

export function getDeleteChannelsChannelNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteChannelsChannelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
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
    const mutationDefaults = getDeleteChannelsChannelNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDatasetsDatasetNameQueryKey(params: Parameters<typeof client.datasets>[0]) {
  return ['datasets', '/datasets/{datasetName}', params] as const
}

export function getDatasetsDatasetNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: Parameters<ReturnType<typeof client.datasets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsDatasetNameQueryKey>
  >({
    queryKey: getDatasetsDatasetNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datasets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDatasetsDatasetName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.datasets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDatasetsDatasetNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDatasetsDatasetNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutDatasetsDatasetNameMutationKey() {
  return ['datasets', '/datasets/{datasetName}', 'PUT'] as const
}

export function getPutDatasetsDatasetNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.datasets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.datasets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatasetsDatasetNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDatasetsDatasetName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.datasets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasets>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.datasets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.datasets>['put']>[1]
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
    const mutationDefaults = getPutDatasetsDatasetNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDatasetsDatasetNameMutationKey() {
  return ['datasets', '/datasets/{datasetName}', 'DELETE'] as const
}

export function getDeleteDatasetsDatasetNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.datasets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.datasets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasetsDatasetNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDatasetsDatasetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.datasets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.datasets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.datasets>['delete']>[1]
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
    const mutationDefaults = getDeleteDatasetsDatasetNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDatastoresDatastoreNameQueryKey(
  params: Parameters<typeof client.datastores>[0],
  options?: Parameters<ReturnType<typeof client.datastores>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datastores', '/datastores/{datastoreName}', params, keyArgs] as const
}

export function getDatastoresDatastoreNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datastores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datastores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datastores>[0],
  options?: Parameters<ReturnType<typeof client.datastores>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datastores>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatastoresDatastoreNameQueryKey>
  >({
    queryKey: getDatastoresDatastoreNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datastores(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDatastoresDatastoreName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datastores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datastores>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.datastores>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datastores>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDatastoresDatastoreNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datastores>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDatastoresDatastoreNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutDatastoresDatastoreNameMutationKey() {
  return ['datastores', '/datastores/{datastoreName}', 'PUT'] as const
}

export function getPutDatastoresDatastoreNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datastores>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datastores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datastores>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.datastores>['put']>[0]
      options?: Parameters<ReturnType<typeof client.datastores>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatastoresDatastoreNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datastores(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDatastoresDatastoreName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datastores>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.datastores>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datastores>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.datastores>['put']>[0]
            options?: Parameters<ReturnType<typeof client.datastores>['put']>[1]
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
    const mutationDefaults = getPutDatastoresDatastoreNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDatastoresDatastoreNameMutationKey() {
  return ['datastores', '/datastores/{datastoreName}', 'DELETE'] as const
}

export function getDeleteDatastoresDatastoreNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datastores>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datastores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datastores>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.datastores>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.datastores>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatastoresDatastoreNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datastores(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDatastoresDatastoreName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datastores>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.datastores>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datastores>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.datastores>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.datastores>['delete']>[1]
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
    const mutationDefaults = getDeleteDatastoresDatastoreNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPipelinesPipelineNameQueryKey(params: Parameters<typeof client.pipelines>[0]) {
  return ['pipelines', '/pipelines/{pipelineName}', params] as const
}

export function getPipelinesPipelineNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipelines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pipelines>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pipelines>[0],
  options?: Parameters<ReturnType<typeof client.pipelines>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pipelines>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPipelinesPipelineNameQueryKey>
  >({
    queryKey: getPipelinesPipelineNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pipelines(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPipelinesPipelineName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipelines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pipelines>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.pipelines>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pipelines>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPipelinesPipelineNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pipelines>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPipelinesPipelineNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutPipelinesPipelineNameMutationKey() {
  return ['pipelines', '/pipelines/{pipelineName}', 'PUT'] as const
}

export function getPutPipelinesPipelineNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pipelines>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pipelines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pipelines>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pipelines>['put']>[0]
      options?: Parameters<ReturnType<typeof client.pipelines>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPipelinesPipelineNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pipelines(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPipelinesPipelineName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pipelines>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.pipelines>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pipelines>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.pipelines>['put']>[0]
            options?: Parameters<ReturnType<typeof client.pipelines>['put']>[1]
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
    const mutationDefaults = getPutPipelinesPipelineNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePipelinesPipelineNameMutationKey() {
  return ['pipelines', '/pipelines/{pipelineName}', 'DELETE'] as const
}

export function getDeletePipelinesPipelineNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipelines>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pipelines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pipelines>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pipelines>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.pipelines>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePipelinesPipelineNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pipelines(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePipelinesPipelineName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipelines>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.pipelines>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pipelines>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.pipelines>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.pipelines>['delete']>[1]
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
    const mutationDefaults = getDeletePipelinesPipelineNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLoggingQueryKey() {
  return ['logging', '/logging'] as const
}

export function getLoggingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logging.get>>['error'], null>,
>(options?: Parameters<typeof client.logging.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLoggingQueryKey>
  >({
    queryKey: getLoggingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logging.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLogging<
  TData = Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logging.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLoggingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logging.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLoggingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutLoggingMutationKey() {
  return ['logging', '/logging', 'PUT'] as const
}

export function getPutLoggingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.logging.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.logging.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.logging.put>[0]
      options?: Parameters<typeof client.logging.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLoggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logging.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLogging<
  TError = Exclude<Awaited<ReturnType<typeof client.logging.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.logging.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.logging.put>[0]
            options?: Parameters<typeof client.logging.put>[1]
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
    const mutationDefaults = getPutLoggingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDatasetsDatasetNameContentsQueryKey(
  params: Parameters<typeof client.datasets>[0],
  options?: Parameters<ReturnType<typeof client.datasets>['contents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datasets', '/datasets/{datasetName}/contents', params, keyArgs] as const
}

export function getDatasetsDatasetNameContentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: Parameters<ReturnType<typeof client.datasets>['contents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['contents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsDatasetNameContentsQueryKey>
  >({
    queryKey: getDatasetsDatasetNameContentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datasets(params)
        .contents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDatasetsDatasetNameContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['contents']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.datasets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasets>['contents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDatasetsDatasetNameContentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasets>['contents']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDatasetsDatasetNameContentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTagsResourceArnQueryKey(
  options: Parameters<(typeof client)['tags#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags#resourceArn', '/tags#resourceArn', keyArgs] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['tags#resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTagsResourceArnQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags#resourceArn', '/tags#resourceArn', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['tags#resourceArn']['post']>[0]
      options: Parameters<(typeof client)['tags#resourceArn']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tags#resourceArn'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['tags#resourceArn']['post']>[0]
            options: Parameters<(typeof client)['tags#resourceArn']['post']>[1]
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
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPipelineactivitiesRunMutationKey() {
  return ['pipelineactivities', '/pipelineactivities/run', 'POST'] as const
}

export function getPostPipelineactivitiesRunMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pipelineactivities.run.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.pipelineactivities.run.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.pipelineactivities.run.post>[0]
      options?: Parameters<typeof client.pipelineactivities.run.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPipelineactivitiesRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pipelineactivities.run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPipelineactivitiesRun<
  TError = Exclude<Awaited<ReturnType<typeof client.pipelineactivities.run.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.pipelineactivities.run.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.pipelineactivities.run.post>[0]
            options?: Parameters<typeof client.pipelineactivities.run.post>[1]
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
    const mutationDefaults = getPostPipelineactivitiesRunMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getChannelsChannelNameSampleQueryKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['sample']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channelName}/sample', params, keyArgs] as const
}

export function getChannelsChannelNameSampleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['sample']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['sample']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['sample']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['sample']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelNameSampleQueryKey>
  >({
    queryKey: getChannelsChannelNameSampleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .sample.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelsChannelNameSample<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['sample']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['sample']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.channels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channels>['sample']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelsChannelNameSampleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['sample']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChannelsChannelNameSampleQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostPipelinesPipelineNameReprocessingMutationKey() {
  return ['pipelines', '/pipelines/{pipelineName}/reprocessing', 'POST'] as const
}

export function getPostPipelinesPipelineNameReprocessingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipelines>['reprocessing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pipelines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pipelines>['reprocessing']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pipelines>['reprocessing']['post']>[0]
      options?: Parameters<ReturnType<typeof client.pipelines>['reprocessing']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPipelinesPipelineNameReprocessingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pipelines(params).reprocessing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPipelinesPipelineNameReprocessing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipelines>['reprocessing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.pipelines>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pipelines>['reprocessing']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.pipelines>['reprocessing']['post']>[0]
            options?: Parameters<ReturnType<typeof client.pipelines>['reprocessing']['post']>[1]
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
    const mutationDefaults = getPostPipelinesPipelineNameReprocessingMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTagsResourceArnTagKeysMutationKey() {
  return ['tags#resourceArn&tagKeys', '/tags#resourceArn&tagKeys', 'DELETE'] as const
}

export function getDeleteTagsResourceArnTagKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[0]
      options: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsResourceArnTagKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tags#resourceArn&tagKeys'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTagsResourceArnTagKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[0]
            options: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[1]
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
    const mutationDefaults = getDeleteTagsResourceArnTagKeysMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
