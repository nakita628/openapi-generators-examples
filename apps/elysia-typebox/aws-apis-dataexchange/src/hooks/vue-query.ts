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

export function getV1JobsJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
) {
  return ['v1', '/v1/jobs/{JobId}', toValue(params)] as const
}

export function getV1JobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1JobsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1JobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1JobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1JobsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1JobsJobIdMutationKey() {
  return ['v1', '/v1/jobs/{JobId}', 'DELETE'] as const
}

export function getDeleteV1JobsJobIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>) {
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
      const { data, error } = await client.v1.jobs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1JobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1JobsJobIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1JobsJobIdMutationKey() {
  return ['v1', '/v1/jobs/{JobId}', 'PATCH'] as const
}

export function getPatchV1JobsJobIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>) {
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
      const { data, error } = await client.v1.jobs(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1JobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1JobsJobIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DataSetsQueryKey(
  options?: Parameters<(typeof client.v1)['data-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/data-sets', keyArgs] as const
}

export function getV1DataSetsQueryOptions(
  options?: Parameters<(typeof client.v1)['data-sets']['get']>[0],
) {
  return {
    queryKey: getV1DataSetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['data-sets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1DataSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['data-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['data-sets']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['data-sets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['data-sets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DataSetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['data-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DataSetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['data-sets'].get({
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

export function usePostV1DataSets<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['data-sets']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DataSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1EventActionsQueryKey(
  options?: Parameters<(typeof client.v1)['event-actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/event-actions', keyArgs] as const
}

export function getV1EventActionsQueryOptions(
  options?: Parameters<(typeof client.v1)['event-actions']['get']>[0],
) {
  return {
    queryKey: getV1EventActionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['event-actions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EventActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['event-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['event-actions']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['event-actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['event-actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EventActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['event-actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EventActionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['event-actions'].get({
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

export function usePostV1EventActions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['event-actions']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1EventActionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1JobsQueryKey(options?: Parameters<typeof client.v1.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/jobs', keyArgs] as const
}

export function getV1JobsQueryOptions(options?: Parameters<typeof client.v1.jobs.get>[0]) {
  return {
    queryKey: getV1JobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Jobs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getV1JobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1JobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.jobs.get({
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

export function usePostV1Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.jobs.post>[0]
            options?: Parameters<typeof client.v1.jobs.post>[1]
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
  const mutationDefaults = getPostV1JobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DataSetsDataSetIdRevisionsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/data-sets/{DataSetId}/revisions', toValue(params), keyArgs] as const
}

export function getV1DataSetsDataSetIdRevisionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DataSetsDataSetIdRevisionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['data-sets'](toValue(params)).revisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1DataSetsDataSetIdRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DataSetsDataSetIdRevisionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DataSetsDataSetIdRevisionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['data-sets'](toValue(params)).revisions.get({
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

export function getPostV1DataSetsDataSetIdRevisionsMutationKey() {
  return ['v1', '/v1/data-sets/{DataSetId}/revisions', 'POST'] as const
}

export function getPostV1DataSetsDataSetIdRevisionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>) {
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
      const { data, error } = await client.v1['data-sets'](toValue(params)).revisions.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DataSetsDataSetIdRevisions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DataSetsDataSetIdRevisionsMutationOptions<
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

export function getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']>[0]
  >,
) {
  return [
    'v1',
    '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['data-sets'](toValue(params))
        .revisions(toValue(params2))
        .assets(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']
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
        getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['data-sets'](toValue(params))
          .revisions(toValue(params2))
          .assets(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']>[0]
  >,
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
      const { data, error } = await client.v1['data-sets'](toValue(params))
        .revisions(toValue(params2))
        .assets(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']>[0]
  >,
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
      const { data, error } = await client.v1['data-sets'](toValue(params))
        .revisions(toValue(params2))
        .assets(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdMutationOptions<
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

export function getV1DataSetsDataSetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
) {
  return ['v1', '/v1/data-sets/{DataSetId}', toValue(params)] as const
}

export function getV1DataSetsDataSetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DataSetsDataSetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['data-sets'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1DataSetsDataSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DataSetsDataSetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['data-sets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DataSetsDataSetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['data-sets'](toValue(params)).get({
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

export function getDeleteV1DataSetsDataSetIdMutationKey() {
  return ['v1', '/v1/data-sets/{DataSetId}', 'DELETE'] as const
}

export function getDeleteV1DataSetsDataSetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>) {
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
      const { data, error } = await client.v1['data-sets'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DataSetsDataSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DataSetsDataSetIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1DataSetsDataSetIdMutationKey() {
  return ['v1', '/v1/data-sets/{DataSetId}', 'PATCH'] as const
}

export function getPatchV1DataSetsDataSetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>) {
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
      const { data, error } = await client.v1['data-sets'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DataSetsDataSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1DataSetsDataSetIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1EventActionsEventActionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['event-actions']>[0]>,
) {
  return ['v1', '/v1/event-actions/{EventActionId}', toValue(params)] as const
}

export function getV1EventActionsEventActionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['event-actions']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['event-actions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EventActionsEventActionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['event-actions'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EventActionsEventActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['event-actions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EventActionsEventActionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['event-actions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EventActionsEventActionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['event-actions'](toValue(params)).get({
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

export function getDeleteV1EventActionsEventActionIdMutationKey() {
  return ['v1', '/v1/event-actions/{EventActionId}', 'DELETE'] as const
}

export function getDeleteV1EventActionsEventActionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['event-actions']>[0]>) {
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
      const { data, error } = await client.v1['event-actions'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1EventActionsEventActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['event-actions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1EventActionsEventActionIdMutationOptions<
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

export function getPatchV1EventActionsEventActionIdMutationKey() {
  return ['v1', '/v1/event-actions/{EventActionId}', 'PATCH'] as const
}

export function getPatchV1EventActionsEventActionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['event-actions']>[0]>) {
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
      const { data, error } = await client.v1['event-actions'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1EventActionsEventActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['event-actions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['event-actions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1EventActionsEventActionIdMutationOptions<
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

export function getV1DataSetsDataSetIdRevisionsRevisionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
) {
  return [
    'v1',
    '/v1/data-sets/{DataSetId}/revisions/{RevisionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1DataSetsDataSetIdRevisionsRevisionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1DataSetsDataSetIdRevisionsRevisionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['data-sets'](toValue(params))
        .revisions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DataSetsDataSetIdRevisionsRevisionId<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DataSetsDataSetIdRevisionsRevisionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DataSetsDataSetIdRevisionsRevisionIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['data-sets'](toValue(params))
          .revisions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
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
      const { data, error } = await client.v1['data-sets'](toValue(params))
        .revisions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DataSetsDataSetIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DataSetsDataSetIdRevisionsRevisionIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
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
      const { data, error } = await client.v1['data-sets'](toValue(params))
        .revisions(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DataSetsDataSetIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1DataSetsDataSetIdRevisionsRevisionIdMutationOptions<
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

export function getV1DataSetsDataSetIdRevisionsRevisionIdAssetsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1DataSetsDataSetIdRevisionsRevisionIdAssetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1DataSetsDataSetIdRevisionsRevisionIdAssetsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['data-sets'](toValue(params))
        .revisions(toValue(params2))
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DataSetsDataSetIdRevisionsRevisionIdAssets<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getV1DataSetsDataSetIdRevisionsRevisionIdAssetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1)['data-sets']>['revisions']>['assets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1DataSetsDataSetIdRevisionsRevisionIdAssetsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['data-sets'](toValue(params))
          .revisions(toValue(params2))
          .assets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{ResourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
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
      const { data, error } = await client.v1['data-sets'](toValue(params))
        .revisions(toValue(params2))
        .revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DataSetsDataSetIdRevisionsRevisionIdRevoke<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['data-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['data-sets']>['revisions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DataSetsDataSetIdRevisionsRevisionIdRevokeMutationOptions<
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

export function usePostV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionId<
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
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdMutationOptions<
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
