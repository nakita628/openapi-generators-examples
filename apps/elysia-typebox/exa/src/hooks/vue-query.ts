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

export function getAgentKey() {
  return ['agent'] as const
}

export function getAnswerKey() {
  return ['answer'] as const
}

export function getBatchesKey() {
  return ['batches'] as const
}

export function getContentsKey() {
  return ['contents'] as const
}

export function getFindSimilarKey() {
  return ['findSimilar'] as const
}

export function getMonitorsKey() {
  return ['monitors'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getV0Key() {
  return ['v0'] as const
}

export function getPostSearchMutationKey() {
  return ['search', '/search', 'POST'] as const
}

export function getPostSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.post>[0]
      options?: Parameters<typeof client.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.search.post>[0]
            options?: Parameters<typeof client.search.post>[1]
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
  const mutationDefaults = getPostSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContentsMutationKey() {
  return ['contents', '/contents', 'POST'] as const
}

export function getPostContentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contents.post>[0]
      options?: Parameters<typeof client.contents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContents<
  TError = Exclude<Awaited<ReturnType<typeof client.contents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contents.post>[0]
            options?: Parameters<typeof client.contents.post>[1]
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
  const mutationDefaults = getPostContentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnswerMutationKey() {
  return ['answer', '/answer', 'POST'] as const
}

export function getPostAnswerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.answer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.answer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.answer.post>[0]
      options?: Parameters<typeof client.answer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnswerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.answer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnswer<
  TError = Exclude<Awaited<ReturnType<typeof client.answer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.answer.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.answer.post>[0]
            options?: Parameters<typeof client.answer.post>[1]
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
  const mutationDefaults = getPostAnswerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFindSimilarMutationKey() {
  return ['findSimilar', '/findSimilar', 'POST'] as const
}

export function getPostFindSimilarMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.findSimilar.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.findSimilar.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.findSimilar.post>[0]
      options?: Parameters<typeof client.findSimilar.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFindSimilarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findSimilar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFindSimilar<
  TError = Exclude<Awaited<ReturnType<typeof client.findSimilar.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.findSimilar.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.findSimilar.post>[0]
            options?: Parameters<typeof client.findSimilar.post>[1]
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
  const mutationDefaults = getPostFindSimilarMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMonitorsQueryKey(options?: Parameters<typeof client.monitors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['monitors', '/monitors', keyArgs] as const
}

export function getMonitorsQueryOptions(options?: Parameters<typeof client.monitors.get>[0]) {
  return {
    queryKey: getMonitorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.monitors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMonitors<
  TData = Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
          ReturnType<typeof getMonitorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.monitors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMonitorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.monitors.get({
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

export function getPostMonitorsMutationKey() {
  return ['monitors', '/monitors', 'POST'] as const
}

export function getPostMonitorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.monitors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.monitors.post>[0]
      options?: Parameters<typeof client.monitors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMonitorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMonitors<
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.monitors.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.monitors.post>[0]
            options?: Parameters<typeof client.monitors.post>[1]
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
  const mutationDefaults = getPostMonitorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMonitorsBatchMutationKey() {
  return ['monitors', '/monitors/batch', 'POST'] as const
}

export function getPostMonitorsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.monitors.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.monitors.batch.post>[0]
      options?: Parameters<typeof client.monitors.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMonitorsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitors.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMonitorsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.monitors.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.monitors.batch.post>[0]
            options?: Parameters<typeof client.monitors.batch.post>[1]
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
  const mutationDefaults = getPostMonitorsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMonitorsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
) {
  return ['monitors', '/monitors/{id}', toValue(params)] as const
}

export function getMonitorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  options?: Parameters<ReturnType<typeof client.monitors>['get']>[0],
) {
  return {
    queryKey: computed(() => getMonitorsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .monitors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMonitorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMonitorsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.monitors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMonitorsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .monitors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteMonitorsIdMutationKey() {
  return ['monitors', '/monitors/{id}', 'DELETE'] as const
}

export function getDeleteMonitorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.monitors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.monitors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMonitorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitors(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMonitorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.monitors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.monitors>['delete']>[1]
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
  const mutationDefaults = getDeleteMonitorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMonitorsIdMutationKey() {
  return ['monitors', '/monitors/{id}', 'PATCH'] as const
}

export function getPatchMonitorsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.monitors>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.monitors>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.monitors>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMonitorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitors(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMonitorsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitors>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.monitors>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.monitors>['patch']>[1]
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
  const mutationDefaults = getPatchMonitorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMonitorsIdTriggerMutationKey() {
  return ['monitors', '/monitors/{id}/trigger', 'POST'] as const
}

export function getPostMonitorsIdTriggerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['trigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.monitors>['trigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.monitors>['trigger']['post']>[0]
      options?: Parameters<ReturnType<typeof client.monitors>['trigger']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMonitorsIdTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitors(toValue(params)).trigger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMonitorsIdTrigger<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['trigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitors>['trigger']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.monitors>['trigger']['post']>[0]
            options?: Parameters<ReturnType<typeof client.monitors>['trigger']['post']>[1]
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
  const mutationDefaults = getPostMonitorsIdTriggerMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMonitorsIdRunsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  options?: Parameters<ReturnType<typeof client.monitors>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['monitors', '/monitors/{id}/runs', toValue(params), keyArgs] as const
}

export function getMonitorsIdRunsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  options?: Parameters<ReturnType<typeof client.monitors>['runs']['get']>[0],
) {
  return {
    queryKey: computed(() => getMonitorsIdRunsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .monitors(toValue(params))
        .runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMonitorsIdRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['runs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitors>['runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitors>['runs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMonitorsIdRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.monitors>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMonitorsIdRunsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .monitors(toValue(params))
          .runs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMonitorsIdRunsRunIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.monitors>['runs']>[0]>,
) {
  return ['monitors', '/monitors/{id}/runs/{runId}', toValue(params), toValue(params2)] as const
}

export function getMonitorsIdRunsRunIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.monitors>['runs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMonitorsIdRunsRunIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .monitors(toValue(params))
        .runs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMonitorsIdRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.monitors>['runs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMonitorsIdRunsRunIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMonitorsIdRunsRunIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .monitors(toValue(params))
          .runs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAgentRunsQueryKey(options?: Parameters<typeof client.agent.runs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent', '/agent/runs', keyArgs] as const
}

export function getAgentRunsQueryOptions(options?: Parameters<typeof client.agent.runs.get>[0]) {
  return {
    queryKey: getAgentRunsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agent.runs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAgentRuns<
  TData = Extract<Awaited<ReturnType<typeof client.agent.runs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.agent.runs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.agent.runs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.agent.runs.get>>, { error: null }>['data'],
          ReturnType<typeof getAgentRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.agent.runs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAgentRunsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agent.runs.get({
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

export function getPostAgentRunsMutationKey() {
  return ['agent', '/agent/runs', 'POST'] as const
}

export function getPostAgentRunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.agent.runs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.agent.runs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.agent.runs.post>[0]
      options?: Parameters<typeof client.agent.runs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent.runs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgentRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.agent.runs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.agent.runs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.agent.runs.post>[0]
            options?: Parameters<typeof client.agent.runs.post>[1]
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
  const mutationDefaults = getPostAgentRunsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAgentRunsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.agent.runs>[0]>,
) {
  return ['agent', '/agent/runs/{id}', toValue(params)] as const
}

export function getAgentRunsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agent.runs>[0]>,
  options?: Parameters<ReturnType<typeof client.agent.runs>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgentRunsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agent
        .runs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAgentRunsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agent.runs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.agent.runs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent.runs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent.runs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentRunsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agent.runs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAgentRunsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agent
          .runs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAgentRunsIdMutationKey() {
  return ['agent', '/agent/runs/{id}', 'DELETE'] as const
}

export function getDeleteAgentRunsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.agent.runs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agent.runs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.agent.runs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.agent.runs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAgentRunsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent.runs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAgentRunsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.agent.runs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent.runs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.agent.runs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.agent.runs>['delete']>[1]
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
  const mutationDefaults = getDeleteAgentRunsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAgentRunsIdCancelMutationKey() {
  return ['agent', '/agent/runs/{id}/cancel', 'POST'] as const
}

export function getPostAgentRunsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.agent.runs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agent.runs>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.agent.runs>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.agent.runs>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentRunsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent.runs(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgentRunsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.agent.runs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent.runs>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.agent.runs>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.agent.runs>['cancel']['post']>[1]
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
  const mutationDefaults = getPostAgentRunsIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAgentRunsIdStopMutationKey() {
  return ['agent', '/agent/runs/{id}/stop', 'POST'] as const
}

export function getPostAgentRunsIdStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.agent.runs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agent.runs>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.agent.runs>['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.agent.runs>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentRunsIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent.runs(toValue(params)).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgentRunsIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.agent.runs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent.runs>['stop']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.agent.runs>['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.agent.runs>['stop']['post']>[1]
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
  const mutationDefaults = getPostAgentRunsIdStopMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAgentRunsIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.agent.runs>[0]>,
  options?: Parameters<ReturnType<typeof client.agent.runs>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent', '/agent/runs/{id}/events', toValue(params), keyArgs] as const
}

export function getAgentRunsIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agent.runs>[0]>,
  options?: Parameters<ReturnType<typeof client.agent.runs>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getAgentRunsIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agent
        .runs(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAgentRunsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.agent.runs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent.runs>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent.runs>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentRunsIdEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agent.runs>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAgentRunsIdEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agent
          .runs(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBatchesQueryKey(options: Parameters<typeof client.batches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['batches', '/batches', keyArgs] as const
}

export function getBatchesQueryOptions(options: Parameters<typeof client.batches.get>[0]) {
  return {
    queryKey: getBatchesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.batches.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBatches<
  TData = Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.batches.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
          ReturnType<typeof getBatchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.batches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBatchesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.batches.get({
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

export function getPostBatchesMutationKey() {
  return ['batches', '/batches', 'POST'] as const
}

export function getPostBatchesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.batches.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.batches.post>[0]
      options: Parameters<typeof client.batches.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBatches<
  TError = Exclude<Awaited<ReturnType<typeof client.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.batches.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.batches.post>[0]
            options: Parameters<typeof client.batches.post>[1]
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
  const mutationDefaults = getPostBatchesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBatchesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.batches>[0]>,
) {
  return ['batches', '/batches/{id}', toValue(params)] as const
}

export function getBatchesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.batches>[0]>,
  options: Parameters<ReturnType<typeof client.batches>['get']>[0],
) {
  return {
    queryKey: computed(() => getBatchesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .batches(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBatchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.batches>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBatchesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.batches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBatchesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .batches(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBatchesIdMutationKey() {
  return ['batches', '/batches/{id}', 'DELETE'] as const
}

export function getDeleteBatchesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.batches>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.batches>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.batches>['delete']>[0]
      options: Parameters<ReturnType<typeof client.batches>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBatchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batches(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBatchesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.batches>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.batches>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.batches>['delete']>[0]
            options: Parameters<ReturnType<typeof client.batches>['delete']>[1]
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
  const mutationDefaults = getDeleteBatchesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBatchesIdCancelMutationKey() {
  return ['batches', '/batches/{id}/cancel', 'POST'] as const
}

export function getPostBatchesIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.batches>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.batches>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.batches>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.batches>['cancel']['post']>[0]
      options: Parameters<ReturnType<typeof client.batches>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchesIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batches(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBatchesIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.batches>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.batches>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.batches>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.batches>['cancel']['post']>[0]
            options: Parameters<ReturnType<typeof client.batches>['cancel']['post']>[1]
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
  const mutationDefaults = getPostBatchesIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV0TeamsMeQueryKey() {
  return ['v0', '/v0/teams/me'] as const
}

export function getV0TeamsMeQueryOptions(options?: Parameters<typeof client.v0.teams.me.get>[0]) {
  return {
    queryKey: getV0TeamsMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0.teams.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV0TeamsMe<
  TData = Extract<Awaited<ReturnType<typeof client.v0.teams.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v0.teams.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v0.teams.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v0.teams.me.get>>, { error: null }>['data'],
          ReturnType<typeof getV0TeamsMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v0.teams.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV0TeamsMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0.teams.me.get({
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

export function getV0WebsetsQueryKey(options?: Parameters<typeof client.v0.websets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/websets', keyArgs] as const
}

export function getV0WebsetsQueryOptions(options?: Parameters<typeof client.v0.websets.get>[0]) {
  return {
    queryKey: getV0WebsetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0.websets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV0Websets<
  TData = Extract<Awaited<ReturnType<typeof client.v0.websets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v0.websets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v0.websets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v0.websets.get>>, { error: null }>['data'],
          ReturnType<typeof getV0WebsetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v0.websets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV0WebsetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0.websets.get({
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

export function getPostV0WebsetsMutationKey() {
  return ['v0', '/v0/websets', 'POST'] as const
}

export function getPostV0WebsetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.websets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v0.websets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v0.websets.post>[0]
      options?: Parameters<typeof client.v0.websets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0WebsetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.websets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0Websets<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.websets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v0.websets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v0.websets.post>[0]
            options?: Parameters<typeof client.v0.websets.post>[1]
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
  const mutationDefaults = getPostV0WebsetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV0WebsetsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  options?: Parameters<ReturnType<typeof client.v0.websets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/websets/{id}', toValue(params), keyArgs] as const
}

export function getV0WebsetsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  options?: Parameters<ReturnType<typeof client.v0.websets>['get']>[0],
) {
  return {
    queryKey: computed(() => getV0WebsetsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0
        .websets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV0WebsetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0.websets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.websets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.websets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV0WebsetsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0.websets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV0WebsetsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0
          .websets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV0WebsetsIdMutationKey() {
  return ['v0', '/v0/websets/{id}', 'POST'] as const
}

export function getPostV0WebsetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.websets>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v0.websets>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v0.websets>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0WebsetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.websets(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0WebsetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.websets>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v0.websets>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v0.websets>['post']>[1]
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
  const mutationDefaults = getPostV0WebsetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV0WebsetsIdMutationKey() {
  return ['v0', '/v0/websets/{id}', 'DELETE'] as const
}

export function getDeleteV0WebsetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.websets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v0.websets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v0.websets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV0WebsetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.websets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV0WebsetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.websets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v0.websets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v0.websets>['delete']>[1]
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
  const mutationDefaults = getDeleteV0WebsetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV0WebsetsIdCancelMutationKey() {
  return ['v0', '/v0/websets/{id}/cancel', 'POST'] as const
}

export function getPostV0WebsetsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.websets>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v0.websets>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v0.websets>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0WebsetsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.websets(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0WebsetsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.websets>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v0.websets>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v0.websets>['cancel']['post']>[1]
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
  const mutationDefaults = getPostV0WebsetsIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV0WebsetsWebsetSearchesMutationKey() {
  return ['v0', '/v0/websets/{webset}/searches', 'POST'] as const
}

export function getPostV0WebsetsWebsetSearchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['searches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.websets>['searches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v0.websets>['searches']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v0.websets>['searches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0WebsetsWebsetSearchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.websets(toValue(params)).searches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0WebsetsWebsetSearches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['searches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.websets>['searches']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v0.websets>['searches']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v0.websets>['searches']['post']>[1]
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
  const mutationDefaults = getPostV0WebsetsWebsetSearchesMutationOptions<TError, TOnMutateResult>(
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

export function getV0WebsetsWebsetSearchesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['searches']>[0]>,
) {
  return ['v0', '/v0/websets/{webset}/searches/{id}', toValue(params), toValue(params2)] as const
}

export function getV0WebsetsWebsetSearchesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['searches']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV0WebsetsWebsetSearchesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0
        .websets(toValue(params))
        .searches(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV0WebsetsWebsetSearchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['searches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV0WebsetsWebsetSearchesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV0WebsetsWebsetSearchesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0
          .websets(toValue(params))
          .searches(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV0WebsetsWebsetSearchesIdCancelMutationKey() {
  return ['v0', '/v0/websets/{webset}/searches/{id}/cancel', 'POST'] as const
}

export function getPostV0WebsetsWebsetSearchesIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['searches']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0WebsetsWebsetSearchesIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0
        .websets(toValue(params))
        .searches(toValue(params2))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0WebsetsWebsetSearchesIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['searches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']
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
  const mutationDefaults = getPostV0WebsetsWebsetSearchesIdCancelMutationOptions<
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

export function getPostV0WebsetsWebsetEnrichmentsMutationKey() {
  return ['v0', '/v0/websets/{webset}/enrichments', 'POST'] as const
}

export function getPostV0WebsetsWebsetEnrichmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v0.websets>['enrichments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v0.websets>['enrichments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0WebsetsWebsetEnrichmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0
        .websets(toValue(params))
        .enrichments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0WebsetsWebsetEnrichments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v0.websets>['enrichments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v0.websets>['enrichments']['post']>[1]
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
  const mutationDefaults = getPostV0WebsetsWebsetEnrichmentsMutationOptions<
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

export function getV0WebsetsWebsetEnrichmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0]>,
) {
  return ['v0', '/v0/websets/{webset}/enrichments/{id}', toValue(params), toValue(params2)] as const
}

export function getV0WebsetsWebsetEnrichmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV0WebsetsWebsetEnrichmentsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0
        .websets(toValue(params))
        .enrichments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV0WebsetsWebsetEnrichmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV0WebsetsWebsetEnrichmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV0WebsetsWebsetEnrichmentsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0
          .websets(toValue(params))
          .enrichments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV0WebsetsWebsetEnrichmentsIdMutationKey() {
  return ['v0', '/v0/websets/{webset}/enrichments/{id}', 'DELETE'] as const
}

export function getDeleteV0WebsetsWebsetEnrichmentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV0WebsetsWebsetEnrichmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0
        .websets(toValue(params))
        .enrichments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV0WebsetsWebsetEnrichmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']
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
  const mutationDefaults = getDeleteV0WebsetsWebsetEnrichmentsIdMutationOptions<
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

export function getPatchV0WebsetsWebsetEnrichmentsIdMutationKey() {
  return ['v0', '/v0/websets/{webset}/enrichments/{id}', 'PATCH'] as const
}

export function getPatchV0WebsetsWebsetEnrichmentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV0WebsetsWebsetEnrichmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0
        .websets(toValue(params))
        .enrichments(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV0WebsetsWebsetEnrichmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']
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
  const mutationDefaults = getPatchV0WebsetsWebsetEnrichmentsIdMutationOptions<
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

export function getPostV0WebsetsWebsetEnrichmentsIdCancelMutationKey() {
  return ['v0', '/v0/websets/{webset}/enrichments/{id}/cancel', 'POST'] as const
}

export function getPostV0WebsetsWebsetEnrichmentsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0WebsetsWebsetEnrichmentsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0
        .websets(toValue(params))
        .enrichments(toValue(params2))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0WebsetsWebsetEnrichmentsIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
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
  const mutationDefaults = getPostV0WebsetsWebsetEnrichmentsIdCancelMutationOptions<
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

export function getV0WebsetsWebsetItemsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['items']>[0]>,
) {
  return ['v0', '/v0/websets/{webset}/items/{id}', toValue(params), toValue(params2)] as const
}

export function getV0WebsetsWebsetItemsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['items']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV0WebsetsWebsetItemsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0
        .websets(toValue(params))
        .items(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV0WebsetsWebsetItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV0WebsetsWebsetItemsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV0WebsetsWebsetItemsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0
          .websets(toValue(params))
          .items(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV0WebsetsWebsetItemsIdMutationKey() {
  return ['v0', '/v0/websets/{webset}/items/{id}', 'DELETE'] as const
}

export function getDeleteV0WebsetsWebsetItemsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['items']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV0WebsetsWebsetItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0
        .websets(toValue(params))
        .items(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV0WebsetsWebsetItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.websets>['items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']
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
  const mutationDefaults = getDeleteV0WebsetsWebsetItemsIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getV0WebsetsWebsetItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  options?: Parameters<ReturnType<typeof client.v0.websets>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/websets/{webset}/items', toValue(params), keyArgs] as const
}

export function getV0WebsetsWebsetItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  options?: Parameters<ReturnType<typeof client.v0.websets>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getV0WebsetsWebsetItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0
        .websets(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV0WebsetsWebsetItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.websets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.websets>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.websets>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV0WebsetsWebsetItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0.websets>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV0WebsetsWebsetItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0
          .websets(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV0WebsetsPreviewMutationKey() {
  return ['v0', '/v0/websets/preview', 'POST'] as const
}

export function getPostV0WebsetsPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.websets.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v0.websets.preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v0.websets.preview.post>[0]
      options?: Parameters<typeof client.v0.websets.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0WebsetsPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.websets.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0WebsetsPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.websets.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v0.websets.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v0.websets.preview.post>[0]
            options?: Parameters<typeof client.v0.websets.preview.post>[1]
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
  const mutationDefaults = getPostV0WebsetsPreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV0MonitorsQueryKey(options?: Parameters<typeof client.v0.monitors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/monitors', keyArgs] as const
}

export function getV0MonitorsQueryOptions(options?: Parameters<typeof client.v0.monitors.get>[0]) {
  return {
    queryKey: getV0MonitorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0.monitors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV0Monitors<
  TData = Extract<Awaited<ReturnType<typeof client.v0.monitors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v0.monitors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v0.monitors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v0.monitors.get>>, { error: null }>['data'],
          ReturnType<typeof getV0MonitorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v0.monitors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV0MonitorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0.monitors.get({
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

export function getPostV0MonitorsMutationKey() {
  return ['v0', '/v0/monitors', 'POST'] as const
}

export function getPostV0MonitorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.monitors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v0.monitors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v0.monitors.post>[0]
      options?: Parameters<typeof client.v0.monitors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0MonitorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.monitors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0Monitors<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.monitors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v0.monitors.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v0.monitors.post>[0]
            options?: Parameters<typeof client.v0.monitors.post>[1]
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
  const mutationDefaults = getPostV0MonitorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV0MonitorsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.monitors>[0]>,
) {
  return ['v0', '/v0/monitors/{id}', toValue(params)] as const
}

export function getV0MonitorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.monitors>[0]>,
  options?: Parameters<ReturnType<typeof client.v0.monitors>['get']>[0],
) {
  return {
    queryKey: computed(() => getV0MonitorsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0
        .monitors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV0MonitorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.monitors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV0MonitorsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0.monitors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV0MonitorsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0
          .monitors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV0MonitorsIdMutationKey() {
  return ['v0', '/v0/monitors/{id}', 'DELETE'] as const
}

export function getDeleteV0MonitorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v0.monitors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v0.monitors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v0.monitors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV0MonitorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.monitors(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV0MonitorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.monitors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v0.monitors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v0.monitors>['delete']>[1]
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
  const mutationDefaults = getDeleteV0MonitorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV0MonitorsIdMutationKey() {
  return ['v0', '/v0/monitors/{id}', 'PATCH'] as const
}

export function getPatchV0MonitorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v0.monitors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v0.monitors>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v0.monitors>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV0MonitorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.monitors(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV0MonitorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.monitors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v0.monitors>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v0.monitors>['patch']>[1]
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
  const mutationDefaults = getPatchV0MonitorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV0MonitorsMonitorRunsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.monitors>[0]>,
) {
  return ['v0', '/v0/monitors/{monitor}/runs', toValue(params)] as const
}

export function getV0MonitorsMonitorRunsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.monitors>[0]>,
  options?: Parameters<ReturnType<typeof client.v0.monitors>['runs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV0MonitorsMonitorRunsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0
        .monitors(toValue(params))
        .runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV0MonitorsMonitorRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['runs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.monitors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['runs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV0MonitorsMonitorRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0.monitors>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV0MonitorsMonitorRunsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0
          .monitors(toValue(params))
          .runs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV0MonitorsMonitorRunsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.monitors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.monitors>['runs']>[0]>,
) {
  return ['v0', '/v0/monitors/{monitor}/runs/{id}', toValue(params), toValue(params2)] as const
}

export function getV0MonitorsMonitorRunsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.monitors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.monitors>['runs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV0MonitorsMonitorRunsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0
        .monitors(toValue(params))
        .runs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV0MonitorsMonitorRunsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.monitors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v0.monitors>['runs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV0MonitorsMonitorRunsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV0MonitorsMonitorRunsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0
          .monitors(toValue(params))
          .runs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV0ImportsQueryKey(options?: Parameters<typeof client.v0.imports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/imports', keyArgs] as const
}

export function getV0ImportsQueryOptions(options?: Parameters<typeof client.v0.imports.get>[0]) {
  return {
    queryKey: getV0ImportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0.imports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV0Imports<
  TData = Extract<Awaited<ReturnType<typeof client.v0.imports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v0.imports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v0.imports.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v0.imports.get>>, { error: null }>['data'],
          ReturnType<typeof getV0ImportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v0.imports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV0ImportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0.imports.get({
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

export function getPostV0ImportsMutationKey() {
  return ['v0', '/v0/imports', 'POST'] as const
}

export function getPostV0ImportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v0.imports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v0.imports.post>[0]
      options?: Parameters<typeof client.v0.imports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0ImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.imports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0Imports<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v0.imports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v0.imports.post>[0]
            options?: Parameters<typeof client.v0.imports.post>[1]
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
  const mutationDefaults = getPostV0ImportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV0ImportsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.imports>[0]>,
) {
  return ['v0', '/v0/imports/{id}', toValue(params)] as const
}

export function getV0ImportsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.imports>[0]>,
  options?: Parameters<ReturnType<typeof client.v0.imports>['get']>[0],
) {
  return {
    queryKey: computed(() => getV0ImportsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0
        .imports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV0ImportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0.imports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.imports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.imports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.imports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV0ImportsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV0ImportsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0
          .imports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV0ImportsIdMutationKey() {
  return ['v0', '/v0/imports/{id}', 'DELETE'] as const
}

export function getDeleteV0ImportsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.imports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v0.imports>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.imports>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v0.imports>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v0.imports>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV0ImportsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.imports(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV0ImportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.imports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.imports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.imports>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v0.imports>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v0.imports>['delete']>[1]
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
  const mutationDefaults = getDeleteV0ImportsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV0ImportsIdMutationKey() {
  return ['v0', '/v0/imports/{id}', 'PATCH'] as const
}

export function getPatchV0ImportsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.imports>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v0.imports>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.imports>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v0.imports>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v0.imports>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV0ImportsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.imports(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV0ImportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.imports>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.imports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.imports>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v0.imports>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v0.imports>['patch']>[1]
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
  const mutationDefaults = getPatchV0ImportsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV0WebhooksQueryKey(options?: Parameters<typeof client.v0.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/webhooks', keyArgs] as const
}

export function getV0WebhooksQueryOptions(options?: Parameters<typeof client.v0.webhooks.get>[0]) {
  return {
    queryKey: getV0WebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV0Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v0.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v0.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v0.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v0.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getV0WebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v0.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV0WebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0.webhooks.get({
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

export function getPostV0WebhooksMutationKey() {
  return ['v0', '/v0/webhooks', 'POST'] as const
}

export function getPostV0WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v0.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v0.webhooks.post>[0]
      options?: Parameters<typeof client.v0.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v0.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v0.webhooks.post>[0]
            options?: Parameters<typeof client.v0.webhooks.post>[1]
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
  const mutationDefaults = getPostV0WebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV0WebhooksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.webhooks>[0]>,
) {
  return ['v0', '/v0/webhooks/{id}', toValue(params)] as const
}

export function getV0WebhooksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.v0.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getV0WebhooksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV0WebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV0WebhooksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV0WebhooksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV0WebhooksIdMutationKey() {
  return ['v0', '/v0/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteV0WebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v0.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v0.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v0.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV0WebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV0WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v0.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v0.webhooks>['delete']>[1]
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
  const mutationDefaults = getDeleteV0WebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV0WebhooksIdMutationKey() {
  return ['v0', '/v0/webhooks/{id}', 'PATCH'] as const
}

export function getPatchV0WebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v0.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v0.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v0.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV0WebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.webhooks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV0WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v0.webhooks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v0.webhooks>['patch']>[1]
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
  const mutationDefaults = getPatchV0WebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV0WebhooksIdAttemptsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.v0.webhooks>['attempts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/webhooks/{id}/attempts', toValue(params), keyArgs] as const
}

export function getV0WebhooksIdAttemptsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.v0.webhooks>['attempts']['get']>[0],
) {
  return {
    queryKey: computed(() => getV0WebhooksIdAttemptsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0
        .webhooks(toValue(params))
        .attempts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV0WebhooksIdAttempts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['attempts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['attempts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['attempts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['attempts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV0WebhooksIdAttemptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0.webhooks>['attempts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV0WebhooksIdAttemptsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0
          .webhooks(toValue(params))
          .attempts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV0EventsQueryKey(options?: Parameters<typeof client.v0.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/events', keyArgs] as const
}

export function getV0EventsQueryOptions(options?: Parameters<typeof client.v0.events.get>[0]) {
  return {
    queryKey: getV0EventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV0Events<
  TData = Extract<Awaited<ReturnType<typeof client.v0.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v0.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v0.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v0.events.get>>, { error: null }>['data'],
          ReturnType<typeof getV0EventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v0.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV0EventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0.events.get({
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

export function getV0EventsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.events>[0]>,
) {
  return ['v0', '/v0/events/{id}', toValue(params)] as const
}

export function getV0EventsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.events>[0]>,
  options?: Parameters<ReturnType<typeof client.v0.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getV0EventsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV0EventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0.events>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV0EventsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV0EventsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
