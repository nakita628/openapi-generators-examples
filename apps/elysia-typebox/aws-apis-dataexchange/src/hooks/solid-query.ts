import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getTagsKey() {
  return ['tags'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdKey() {
  return [
    'v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id',
  ] as const
}

export function getV1JobsJobIdQueryKey(params: Parameters<typeof client.v1.jobs>[0]) {
  return ['v1', '/v1/jobs/{JobId}', params] as const
}

export function getV1JobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.jobs>[0],
  options?: Parameters<ReturnType<typeof client.v1.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1JobsJobIdQueryKey>
  >({
    queryKey: getV1JobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1JobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1JobsJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.jobs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1JobsJobIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV1JobsJobIdMutationKey() {
  return ['v1', '/v1/jobs/{JobId}', 'DELETE'] as const
}

export function getDeleteV1JobsJobIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.jobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1JobsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1JobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.jobs>['delete']>[1]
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
    const mutationDefaults = getDeleteV1JobsJobIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV1JobsJobIdMutationKey() {
  return ['v1', '/v1/jobs/{JobId}', 'PATCH'] as const
}

export function getPatchV1JobsJobIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.jobs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.jobs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1JobsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jobs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1JobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.jobs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.jobs>['patch']>[1]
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
    const mutationDefaults = getPatchV1JobsJobIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1DataSetsQueryKey(
  options?: Parameters<(typeof client.v1)['data-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/data-sets', keyArgs] as const
}

export function getV1DataSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['data-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['data-sets']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v1)['data-sets']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.v1)['data-sets']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DataSetsQueryKey>
  >({
    queryKey: getV1DataSetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['data-sets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1DataSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['data-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['data-sets']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['data-sets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1DataSetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['data-sets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1DataSetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1DataSetsMutationKey() {
  return ['v1', '/v1/data-sets', 'POST'] as const
}

export function getPostV1DataSetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['data-sets']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.v1)['data-sets']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['data-sets']['post']>[0]
      options?: Parameters<(typeof client.v1)['data-sets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DataSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['data-sets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DataSets<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['data-sets']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['data-sets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['data-sets']['post']>[0]
            options?: Parameters<(typeof client.v1)['data-sets']['post']>[1]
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
    const mutationDefaults = getPostV1DataSetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1EventActionsQueryKey(
  options?: Parameters<(typeof client.v1)['event-actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/event-actions', keyArgs] as const
}

export function getV1EventActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['event-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['event-actions']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v1)['event-actions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['event-actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EventActionsQueryKey>
  >({
    queryKey: getV1EventActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['event-actions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1EventActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['event-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['event-actions']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['event-actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1EventActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['event-actions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1EventActionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1EventActionsMutationKey() {
  return ['v1', '/v1/event-actions', 'POST'] as const
}

export function getPostV1EventActionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['event-actions']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['event-actions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['event-actions']['post']>[0]
      options?: Parameters<(typeof client.v1)['event-actions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EventActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['event-actions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1EventActions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['event-actions']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['event-actions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['event-actions']['post']>[0]
            options?: Parameters<(typeof client.v1)['event-actions']['post']>[1]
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
    const mutationDefaults = getPostV1EventActionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1JobsQueryKey(options?: Parameters<typeof client.v1.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/jobs', keyArgs] as const
}

export function getV1JobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1JobsQueryKey>
  >({
    queryKey: getV1JobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Jobs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1JobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.jobs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1JobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1JobsMutationKey() {
  return ['v1', '/v1/jobs', 'POST'] as const
}

export function getPostV1JobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.jobs.post>[0]
      options?: Parameters<typeof client.v1.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.jobs.post>[0]
            options?: Parameters<typeof client.v1.jobs.post>[1]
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
    const mutationDefaults = getPostV1JobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1DataSetsDataSetIdRevisionsQueryKey(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/data-sets/{DataSetId}/revisions', params, keyArgs] as const
}

export function getV1DataSetsDataSetIdRevisionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DataSetsDataSetIdRevisionsQueryKey>
  >({
    queryKey: getV1DataSetsDataSetIdRevisionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['data-sets'](params).revisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1DataSetsDataSetIdRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['data-sets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1DataSetsDataSetIdRevisionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1DataSetsDataSetIdRevisionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1DataSetsDataSetIdRevisionsMutationKey() {
  return ['v1', '/v1/data-sets/{DataSetId}/revisions', 'POST'] as const
}

export function getPostV1DataSetsDataSetIdRevisionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['data-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DataSetsDataSetIdRevisionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['data-sets'](params).revisions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DataSetsDataSetIdRevisions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['data-sets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['data-sets']>['revisions']['post']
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
    const mutationDefaults = getPostV1DataSetsDataSetIdRevisionsMutationOptions<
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

export function getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdQueryKey(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
  >[0],
) {
  return [
    'v1',
    '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdQueryKey>
  >({
    queryKey: getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['data-sets'](params)
        .revisions(params2)
        .assets(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['data-sets']>[0],
  params2: () => Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdMutationKey() {
  return [
    'v1',
    '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}',
    'DELETE',
  ] as const
}

export function getDeleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['data-sets'](params)
        .revisions(params2)
        .assets(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['data-sets']>[0],
  params2: () => Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
              >['delete']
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
      getDeleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdMutationKey() {
  return [
    'v1',
    '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}',
    'PATCH',
  ] as const
}

export function getPatchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['data-sets'](params)
        .revisions(params2)
        .assets(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['data-sets']>[0],
  params2: () => Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
              >['patch']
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
      getPatchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1DataSetsDataSetIdQueryKey(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
) {
  return ['v1', '/v1/data-sets/{DataSetId}', params] as const
}

export function getV1DataSetsDataSetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DataSetsDataSetIdQueryKey>
  >({
    queryKey: getV1DataSetsDataSetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['data-sets'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1DataSetsDataSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['data-sets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1DataSetsDataSetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1DataSetsDataSetIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV1DataSetsDataSetIdMutationKey() {
  return ['v1', '/v1/data-sets/{DataSetId}', 'DELETE'] as const
}

export function getDeleteV1DataSetsDataSetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['data-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DataSetsDataSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['data-sets'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1DataSetsDataSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['data-sets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['delete']>[1]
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
    const mutationDefaults = getDeleteV1DataSetsDataSetIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV1DataSetsDataSetIdMutationKey() {
  return ['v1', '/v1/data-sets/{DataSetId}', 'PATCH'] as const
}

export function getPatchV1DataSetsDataSetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['data-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['data-sets']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DataSetsDataSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['data-sets'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1DataSetsDataSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['data-sets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1)['data-sets']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['patch']>[1]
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
    const mutationDefaults = getPatchV1DataSetsDataSetIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1EventActionsEventActionIdQueryKey(
  params: Parameters<(typeof client.v1)['event-actions']>[0],
) {
  return ['v1', '/v1/event-actions/{EventActionId}', params] as const
}

export function getV1EventActionsEventActionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['event-actions']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['event-actions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EventActionsEventActionIdQueryKey>
  >({
    queryKey: getV1EventActionsEventActionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['event-actions'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1EventActionsEventActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['event-actions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1EventActionsEventActionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['event-actions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1EventActionsEventActionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV1EventActionsEventActionIdMutationKey() {
  return ['v1', '/v1/event-actions/{EventActionId}', 'DELETE'] as const
}

export function getDeleteV1EventActionsEventActionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['event-actions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['event-actions']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['event-actions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1EventActionsEventActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['event-actions'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1EventActionsEventActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['event-actions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1)['event-actions']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['event-actions']>['delete']>[1]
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
    const mutationDefaults = getDeleteV1EventActionsEventActionIdMutationOptions<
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

export function getPatchV1EventActionsEventActionIdMutationKey() {
  return ['v1', '/v1/event-actions/{EventActionId}', 'PATCH'] as const
}

export function getPatchV1EventActionsEventActionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['event-actions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['event-actions']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['event-actions']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1EventActionsEventActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['event-actions'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1EventActionsEventActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['event-actions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1)['event-actions']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['event-actions']>['patch']>[1]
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
    const mutationDefaults = getPatchV1EventActionsEventActionIdMutationOptions<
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

export function getV1DataSetsDataSetIdRevisionsRevisionIdQueryKey(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
) {
  return ['v1', '/v1/data-sets/{DataSetId}/revisions/{RevisionId}', params, params2] as const
}

export function getV1DataSetsDataSetIdRevisionsRevisionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DataSetsDataSetIdRevisionsRevisionIdQueryKey>
  >({
    queryKey: getV1DataSetsDataSetIdRevisionsRevisionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['data-sets'](params)
        .revisions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1DataSetsDataSetIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['data-sets']>[0],
  params2: () => Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1DataSetsDataSetIdRevisionsRevisionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1DataSetsDataSetIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV1DataSetsDataSetIdRevisionsRevisionIdMutationKey() {
  return ['v1', '/v1/data-sets/{DataSetId}/revisions/{RevisionId}', 'DELETE'] as const
}

export function getDeleteV1DataSetsDataSetIdRevisionsRevisionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DataSetsDataSetIdRevisionsRevisionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['data-sets'](params)
        .revisions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1DataSetsDataSetIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['data-sets']>[0],
  params2: () => Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['delete']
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
    const mutationDefaults = getDeleteV1DataSetsDataSetIdRevisionsRevisionIdMutationOptions<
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

export function getPatchV1DataSetsDataSetIdRevisionsRevisionIdMutationKey() {
  return ['v1', '/v1/data-sets/{DataSetId}/revisions/{RevisionId}', 'PATCH'] as const
}

export function getPatchV1DataSetsDataSetIdRevisionsRevisionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DataSetsDataSetIdRevisionsRevisionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['data-sets'](params)
        .revisions(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1DataSetsDataSetIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['data-sets']>[0],
  params2: () => Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['patch']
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
    const mutationDefaults = getPatchV1DataSetsDataSetIdRevisionsRevisionIdMutationOptions<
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

export function getV1DataSetsDataSetIdRevisionsRevisionIdAssetsQueryKey(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1DataSetsDataSetIdRevisionsRevisionIdAssetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DataSetsDataSetIdRevisionsRevisionIdAssetsQueryKey>
  >({
    queryKey: getV1DataSetsDataSetIdRevisionsRevisionIdAssetsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['data-sets'](params)
        .revisions(params2)
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1DataSetsDataSetIdRevisionsRevisionIdAssets<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['data-sets']>[0],
  params2: () => Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v1)['data-sets']>['revisions']
                >['assets']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1DataSetsDataSetIdRevisionsRevisionIdAssetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1DataSetsDataSetIdRevisionsRevisionIdAssetsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{ResourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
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
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1DataSetsDataSetIdRevisionsRevisionIdRevokeMutationKey() {
  return ['v1', '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/revoke', 'POST'] as const
}

export function getPostV1DataSetsDataSetIdRevisionsRevisionIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['data-sets']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['revoke']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['revoke']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DataSetsDataSetIdRevisionsRevisionIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['data-sets'](params)
        .revisions(params2)
        .revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DataSetsDataSetIdRevisionsRevisionIdRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['data-sets']>[0],
  params2: () => Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v1)['data-sets']>['revisions']
                >['revoke']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['revoke']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['revoke']['post']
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
    const mutationDefaults = getPostV1DataSetsDataSetIdRevisionsRevisionIdRevokeMutationOptions<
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

export function getPostV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdMutationKey() {
  return [
    'v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id',
    '/v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id',
    'POST',
  ] as const
}

export function getPostV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id']['post']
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
          (typeof client)['v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id']['post']
      >[0]
      options: Parameters<
        (typeof client)['v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id']['post']
            >[0]
            options: Parameters<
              (typeof client)['v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id']['post']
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
      getPostV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdMutationOptions<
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
