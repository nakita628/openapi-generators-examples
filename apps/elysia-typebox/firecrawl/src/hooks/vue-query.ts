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

export function getBatchKey() {
  return ['batch'] as const
}

export function getCrawlKey() {
  return ['crawl'] as const
}

export function getExtractKey() {
  return ['extract'] as const
}

export function getFeedbackKey() {
  return ['feedback'] as const
}

export function getInteractKey() {
  return ['interact'] as const
}

export function getMapKey() {
  return ['map'] as const
}

export function getMonitorKey() {
  return ['monitor'] as const
}

export function getParseKey() {
  return ['parse'] as const
}

export function getScrapeKey() {
  return ['scrape'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSupportKey() {
  return ['support'] as const
}

export function getTeamKey() {
  return ['team'] as const
}

export function getMonitorQueryKey(options?: Parameters<typeof client.monitor.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['monitor', '/monitor', keyArgs] as const
}

export function getMonitorQueryOptions(options?: Parameters<typeof client.monitor.get>[0]) {
  return {
    queryKey: getMonitorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.monitor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMonitor<
  TData = Extract<Awaited<ReturnType<typeof client.monitor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.monitor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.monitor.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.monitor.get>>, { error: null }>['data'],
          ReturnType<typeof getMonitorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.monitor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMonitorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.monitor.get({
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

export function getPostMonitorMutationKey() {
  return ['monitor', '/monitor', 'POST'] as const
}

export function getPostMonitorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.monitor.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.monitor.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.monitor.post>[0]
      options?: Parameters<typeof client.monitor.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.monitor.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.monitor.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.monitor.post>[0]
            options?: Parameters<typeof client.monitor.post>[1]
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
  const mutationDefaults = getPostMonitorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMonitorMonitorIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>,
) {
  return ['monitor', '/monitor/{monitorId}', toValue(params)] as const
}

export function getMonitorMonitorIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>,
  options?: Parameters<ReturnType<typeof client.monitor>['get']>[0],
) {
  return {
    queryKey: computed(() => getMonitorMonitorIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .monitor(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMonitorMonitorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.monitor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitor>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitor>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitor>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMonitorMonitorIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.monitor>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMonitorMonitorIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .monitor(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteMonitorMonitorIdMutationKey() {
  return ['monitor', '/monitor/{monitorId}', 'DELETE'] as const
}

export function getDeleteMonitorMonitorIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitor>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.monitor>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.monitor>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.monitor>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMonitorMonitorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitor(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMonitorMonitorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitor>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitor>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.monitor>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.monitor>['delete']>[1]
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
  const mutationDefaults = getDeleteMonitorMonitorIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMonitorMonitorIdMutationKey() {
  return ['monitor', '/monitor/{monitorId}', 'PATCH'] as const
}

export function getPatchMonitorMonitorIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitor>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.monitor>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.monitor>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.monitor>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMonitorMonitorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitor(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMonitorMonitorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitor>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitor>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.monitor>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.monitor>['patch']>[1]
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
  const mutationDefaults = getPatchMonitorMonitorIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMonitorMonitorIdRunMutationKey() {
  return ['monitor', '/monitor/{monitorId}/run', 'POST'] as const
}

export function getPostMonitorMonitorIdRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitor>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.monitor>['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.monitor>['run']['post']>[0]
      options?: Parameters<ReturnType<typeof client.monitor>['run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMonitorMonitorIdRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitor(toValue(params)).run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMonitorMonitorIdRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitor>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitor>['run']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.monitor>['run']['post']>[0]
            options?: Parameters<ReturnType<typeof client.monitor>['run']['post']>[1]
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
  const mutationDefaults = getPostMonitorMonitorIdRunMutationOptions<TError, TOnMutateResult>(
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

export function getMonitorMonitorIdChecksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>,
  options?: Parameters<ReturnType<typeof client.monitor>['checks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['monitor', '/monitor/{monitorId}/checks', toValue(params), keyArgs] as const
}

export function getMonitorMonitorIdChecksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>,
  options?: Parameters<ReturnType<typeof client.monitor>['checks']['get']>[0],
) {
  return {
    queryKey: computed(() => getMonitorMonitorIdChecksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .monitor(toValue(params))
        .checks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMonitorMonitorIdChecks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.monitor>['checks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitor>['checks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitor>['checks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.monitor>['checks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMonitorMonitorIdChecksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.monitor>['checks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMonitorMonitorIdChecksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .monitor(toValue(params))
          .checks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMonitorMonitorIdChecksCheckIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.monitor>['checks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'monitor',
    '/monitor/{monitorId}/checks/{checkId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMonitorMonitorIdChecksCheckIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.monitor>['checks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMonitorMonitorIdChecksCheckIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .monitor(toValue(params))
        .checks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMonitorMonitorIdChecksCheckId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.monitor>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.monitor>['checks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMonitorMonitorIdChecksCheckIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.monitor>['checks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMonitorMonitorIdChecksCheckIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .monitor(toValue(params))
          .checks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostScrapeMutationKey() {
  return ['scrape', '/scrape', 'POST'] as const
}

export function getPostScrapeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scrape.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scrape.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scrape.post>[0]
      options?: Parameters<typeof client.scrape.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScrapeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrape.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScrape<
  TError = Exclude<Awaited<ReturnType<typeof client.scrape.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scrape.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scrape.post>[0]
            options?: Parameters<typeof client.scrape.post>[1]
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
  const mutationDefaults = getPostScrapeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostScrapeJobIdInteractMutationKey() {
  return ['scrape', '/scrape/{jobId}/interact', 'POST'] as const
}

export function getPostScrapeJobIdInteractMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.scrape>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scrape>['interact']['post']>[0]
      options?: Parameters<ReturnType<typeof client.scrape>['interact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScrapeJobIdInteractMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrape(toValue(params)).interact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScrapeJobIdInteract<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scrape>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.scrape>['interact']['post']>[0]
            options?: Parameters<ReturnType<typeof client.scrape>['interact']['post']>[1]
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
  const mutationDefaults = getPostScrapeJobIdInteractMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteScrapeJobIdInteractMutationKey() {
  return ['scrape', '/scrape/{jobId}/interact', 'DELETE'] as const
}

export function getDeleteScrapeJobIdInteractMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.scrape>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scrape>['interact']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.scrape>['interact']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScrapeJobIdInteractMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrape(toValue(params)).interact.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScrapeJobIdInteract<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scrape>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrape>['interact']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.scrape>['interact']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.scrape>['interact']['delete']>[1]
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
  const mutationDefaults = getDeleteScrapeJobIdInteractMutationOptions<TError, TOnMutateResult>(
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

export function getPostParseMutationKey() {
  return ['parse', '/parse', 'POST'] as const
}

export function getPostParseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.parse.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.parse.post>[0]
      options?: Parameters<typeof client.parse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostParseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.parse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostParse<
  TError = Exclude<Awaited<ReturnType<typeof client.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.parse.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.parse.post>[0]
            options?: Parameters<typeof client.parse.post>[1]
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
  const mutationDefaults = getPostParseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getParseFormatsQueryKey() {
  return ['parse', '/parse/formats'] as const
}

export function getParseFormatsQueryOptions(
  options?: Parameters<typeof client.parse.formats.get>[0],
) {
  return {
    queryKey: getParseFormatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.parse.formats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useParseFormats<
  TData = Extract<Awaited<ReturnType<typeof client.parse.formats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parse.formats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.parse.formats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.parse.formats.get>>, { error: null }>['data'],
          ReturnType<typeof getParseFormatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.parse.formats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getParseFormatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.parse.formats.get({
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

export function getPostBatchScrapeMutationKey() {
  return ['batch', '/batch/scrape', 'POST'] as const
}

export function getPostBatchScrapeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.scrape.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.batch.scrape.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.batch.scrape.post>[0]
      options?: Parameters<typeof client.batch.scrape.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchScrapeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batch.scrape.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBatchScrape<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.scrape.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.batch.scrape.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.batch.scrape.post>[0]
            options?: Parameters<typeof client.batch.scrape.post>[1]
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
  const mutationDefaults = getPostBatchScrapeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBatchScrapeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.batch.scrape>[0]>,
) {
  return ['batch', '/batch/scrape/{id}', toValue(params)] as const
}

export function getBatchScrapeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.batch.scrape>[0]>,
  options?: Parameters<ReturnType<typeof client.batch.scrape>['get']>[0],
) {
  return {
    queryKey: computed(() => getBatchScrapeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.batch
        .scrape(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBatchScrapeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.batch.scrape>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBatchScrapeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.batch.scrape>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBatchScrapeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.batch
          .scrape(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBatchScrapeIdMutationKey() {
  return ['batch', '/batch/scrape/{id}', 'DELETE'] as const
}

export function getDeleteBatchScrapeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.batch.scrape>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.batch.scrape>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.batch.scrape>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBatchScrapeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batch.scrape(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBatchScrapeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.batch.scrape>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.batch.scrape>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.batch.scrape>['delete']>[1]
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
  const mutationDefaults = getDeleteBatchScrapeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBatchScrapeIdErrorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.batch.scrape>[0]>,
) {
  return ['batch', '/batch/scrape/{id}/errors', toValue(params)] as const
}

export function getBatchScrapeIdErrorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.batch.scrape>[0]>,
  options?: Parameters<ReturnType<typeof client.batch.scrape>['errors']['get']>[0],
) {
  return {
    queryKey: computed(() => getBatchScrapeIdErrorsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.batch
        .scrape(toValue(params))
        .errors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBatchScrapeIdErrors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['errors']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.batch.scrape>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['errors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.batch.scrape>['errors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBatchScrapeIdErrorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.batch.scrape>['errors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBatchScrapeIdErrorsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.batch
          .scrape(toValue(params))
          .errors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrawlIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.crawl>[0]>) {
  return ['crawl', '/crawl/{id}', toValue(params)] as const
}

export function getCrawlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crawl>[0]>,
  options?: Parameters<ReturnType<typeof client.crawl>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrawlIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .crawl(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrawlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crawl>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crawl>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crawl>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crawl>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crawl>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrawlIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crawl>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrawlIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .crawl(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCrawlIdMutationKey() {
  return ['crawl', '/crawl/{id}', 'DELETE'] as const
}

export function getDeleteCrawlIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crawl>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.crawl>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crawl>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crawl>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.crawl>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrawlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crawl(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrawlId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crawl>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crawl>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crawl>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.crawl>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.crawl>['delete']>[1]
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
  const mutationDefaults = getDeleteCrawlIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrawlIdErrorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.crawl>[0]>,
) {
  return ['crawl', '/crawl/{id}/errors', toValue(params)] as const
}

export function getCrawlIdErrorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crawl>[0]>,
  options?: Parameters<ReturnType<typeof client.crawl>['errors']['get']>[0],
) {
  return {
    queryKey: computed(() => getCrawlIdErrorsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .crawl(toValue(params))
        .errors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrawlIdErrors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crawl>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crawl>['errors']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crawl>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crawl>['errors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crawl>['errors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrawlIdErrorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crawl>['errors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrawlIdErrorsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .crawl(toValue(params))
          .errors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCrawlMutationKey() {
  return ['crawl', '/crawl', 'POST'] as const
}

export function getPostCrawlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crawl.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crawl.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crawl.post>[0]
      options?: Parameters<typeof client.crawl.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrawlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crawl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrawl<
  TError = Exclude<Awaited<ReturnType<typeof client.crawl.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.crawl.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.crawl.post>[0]
            options?: Parameters<typeof client.crawl.post>[1]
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
  const mutationDefaults = getPostCrawlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCrawlParamsPreviewMutationKey() {
  return ['crawl', '/crawl/params-preview', 'POST'] as const
}

export function getPostCrawlParamsPreviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crawl)['params-preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crawl)['params-preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crawl)['params-preview']['post']>[0]
      options?: Parameters<(typeof client.crawl)['params-preview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrawlParamsPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crawl['params-preview'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrawlParamsPreview<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crawl)['params-preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crawl)['params-preview']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.crawl)['params-preview']['post']>[0]
            options?: Parameters<(typeof client.crawl)['params-preview']['post']>[1]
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
  const mutationDefaults = getPostCrawlParamsPreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMapMutationKey() {
  return ['map', '/map', 'POST'] as const
}

export function getPostMapMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.map.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.map.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.map.post>[0]
      options?: Parameters<typeof client.map.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.map.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMap<
  TError = Exclude<Awaited<ReturnType<typeof client.map.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.map.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.map.post>[0]
            options?: Parameters<typeof client.map.post>[1]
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
  const mutationDefaults = getPostMapMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostExtractMutationKey() {
  return ['extract', '/extract', 'POST'] as const
}

export function getPostExtractMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.extract.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.extract.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.extract.post>[0]
      options?: Parameters<typeof client.extract.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExtractMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extract.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExtract<
  TError = Exclude<Awaited<ReturnType<typeof client.extract.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.extract.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.extract.post>[0]
            options?: Parameters<typeof client.extract.post>[1]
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
  const mutationDefaults = getPostExtractMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExtractIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.extract>[0]>,
) {
  return ['extract', '/extract/{id}', toValue(params)] as const
}

export function getExtractIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.extract>[0]>,
  options?: Parameters<ReturnType<typeof client.extract>['get']>[0],
) {
  return {
    queryKey: computed(() => getExtractIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .extract(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useExtractId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extract>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.extract>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.extract>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extract>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extract>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtractIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extract>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getExtractIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .extract(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAgentQueryKey(options?: Parameters<typeof client.agent.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent', '/agent', keyArgs] as const
}

export function getAgentQueryOptions(options?: Parameters<typeof client.agent.get>[0]) {
  return {
    queryKey: getAgentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agent.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAgent<
  TData = Extract<Awaited<ReturnType<typeof client.agent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.agent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.agent.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.agent.get>>, { error: null }>['data'],
          ReturnType<typeof getAgentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.agent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAgentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agent.get({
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

export function getPostAgentMutationKey() {
  return ['agent', '/agent', 'POST'] as const
}

export function getPostAgentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.agent.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.agent.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.agent.post>[0]
      options?: Parameters<typeof client.agent.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgent<
  TError = Exclude<Awaited<ReturnType<typeof client.agent.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.agent.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.agent.post>[0]
            options?: Parameters<typeof client.agent.post>[1]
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
  const mutationDefaults = getPostAgentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAgentJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.agent>[0]>,
) {
  return ['agent', '/agent/{jobId}', toValue(params)] as const
}

export function getAgentJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agent>[0]>,
  options?: Parameters<ReturnType<typeof client.agent>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgentJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .agent(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAgentJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agent>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.agent>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agent>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAgentJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .agent(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAgentJobIdMutationKey() {
  return ['agent', '/agent/{jobId}', 'DELETE'] as const
}

export function getDeleteAgentJobIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agent>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.agent>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agent>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.agent>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.agent>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAgentJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAgentJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agent>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.agent>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.agent>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.agent>['delete']>[1]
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
  const mutationDefaults = getDeleteAgentJobIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAgentJobIdTraceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.agent>[0]>,
  options?: Parameters<ReturnType<typeof client.agent>['trace']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent', '/agent/{jobId}/trace', toValue(params), keyArgs] as const
}

export function getAgentJobIdTraceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agent>[0]>,
  options?: Parameters<ReturnType<typeof client.agent>['trace']['get']>[0],
) {
  return {
    queryKey: computed(() => getAgentJobIdTraceQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .agent(toValue(params))
        .trace.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAgentJobIdTrace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent>['trace']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent>['trace']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.agent>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent>['trace']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agent>['trace']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentJobIdTraceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agent>['trace']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAgentJobIdTraceQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .agent(toValue(params))
          .trace.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAgentJobIdSnapshotsSnapshotIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.agent>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent>['snapshots']>[0]>,
) {
  return [
    'agent',
    '/agent/{jobId}/snapshots/{snapshotId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAgentJobIdSnapshotsSnapshotIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agent>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent>['snapshots']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgentJobIdSnapshotsSnapshotIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .agent(toValue(params))
        .snapshots(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAgentJobIdSnapshotsSnapshotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.agent>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.agent>['snapshots']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentJobIdSnapshotsSnapshotIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.agent>['snapshots']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAgentJobIdSnapshotsSnapshotIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .agent(toValue(params))
          .snapshots(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrawlActiveQueryKey() {
  return ['crawl', '/crawl/active'] as const
}

export function getCrawlActiveQueryOptions(
  options?: Parameters<typeof client.crawl.active.get>[0],
) {
  return {
    queryKey: getCrawlActiveQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crawl.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrawlActive<
  TData = Extract<Awaited<ReturnType<typeof client.crawl.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crawl.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crawl.active.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crawl.active.get>>, { error: null }>['data'],
          ReturnType<typeof getCrawlActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crawl.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrawlActiveQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crawl.active.get({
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

export function getTeamCreditUsageQueryKey() {
  return ['team', '/team/credit-usage'] as const
}

export function getTeamCreditUsageQueryOptions(
  options?: Parameters<(typeof client.team)['credit-usage']['get']>[0],
) {
  return {
    queryKey: getTeamCreditUsageQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.team['credit-usage'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamCreditUsage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.team)['credit-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.team)['credit-usage']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.team)['credit-usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.team)['credit-usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamCreditUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.team)['credit-usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamCreditUsageQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.team['credit-usage'].get({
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

export function getTeamCreditUsageHistoricalQueryKey(
  options?: Parameters<(typeof client.team)['credit-usage']['historical']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/credit-usage/historical', keyArgs] as const
}

export function getTeamCreditUsageHistoricalQueryOptions(
  options?: Parameters<(typeof client.team)['credit-usage']['historical']['get']>[0],
) {
  return {
    queryKey: getTeamCreditUsageHistoricalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.team['credit-usage'].historical.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamCreditUsageHistorical<
  TData = Extract<
    Awaited<ReturnType<(typeof client.team)['credit-usage']['historical']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.team)['credit-usage']['historical']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.team)['credit-usage']['historical']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.team)['credit-usage']['historical']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamCreditUsageHistoricalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.team)['credit-usage']['historical']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamCreditUsageHistoricalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.team['credit-usage'].historical.get({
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

export function getTeamTokenUsageQueryKey() {
  return ['team', '/team/token-usage'] as const
}

export function getTeamTokenUsageQueryOptions(
  options?: Parameters<(typeof client.team)['token-usage']['get']>[0],
) {
  return {
    queryKey: getTeamTokenUsageQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.team['token-usage'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTokenUsage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.team)['token-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.team)['token-usage']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.team)['token-usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.team)['token-usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTokenUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.team)['token-usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamTokenUsageQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.team['token-usage'].get({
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

export function getTeamTokenUsageHistoricalQueryKey(
  options?: Parameters<(typeof client.team)['token-usage']['historical']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/token-usage/historical', keyArgs] as const
}

export function getTeamTokenUsageHistoricalQueryOptions(
  options?: Parameters<(typeof client.team)['token-usage']['historical']['get']>[0],
) {
  return {
    queryKey: getTeamTokenUsageHistoricalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.team['token-usage'].historical.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTokenUsageHistorical<
  TData = Extract<
    Awaited<ReturnType<(typeof client.team)['token-usage']['historical']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.team)['token-usage']['historical']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.team)['token-usage']['historical']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.team)['token-usage']['historical']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTokenUsageHistoricalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.team)['token-usage']['historical']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamTokenUsageHistoricalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.team['token-usage'].historical.get({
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

export function getTeamQueueStatusQueryKey() {
  return ['team', '/team/queue-status'] as const
}

export function getTeamQueueStatusQueryOptions(
  options?: Parameters<(typeof client.team)['queue-status']['get']>[0],
) {
  return {
    queryKey: getTeamQueueStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.team['queue-status'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamQueueStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.team)['queue-status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.team)['queue-status']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.team)['queue-status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.team)['queue-status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamQueueStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.team)['queue-status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamQueueStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.team['queue-status'].get({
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

export function getTeamActivityQueryKey(options?: Parameters<typeof client.team.activity.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/activity', keyArgs] as const
}

export function getTeamActivityQueryOptions(
  options?: Parameters<typeof client.team.activity.get>[0],
) {
  return {
    queryKey: getTeamActivityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.team.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamActivity<
  TData = Extract<Awaited<ReturnType<typeof client.team.activity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.team.activity.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.team.activity.get>>, { error: null }>['data'],
          ReturnType<typeof getTeamActivityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamActivityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.team.activity.get({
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

export function getInteractQueryKey(options?: Parameters<typeof client.interact.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['interact', '/interact', keyArgs] as const
}

export function getInteractQueryOptions(options?: Parameters<typeof client.interact.get>[0]) {
  return {
    queryKey: getInteractQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.interact.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInteract<
  TData = Extract<Awaited<ReturnType<typeof client.interact.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.interact.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.interact.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.interact.get>>, { error: null }>['data'],
          ReturnType<typeof getInteractQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.interact.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInteractQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.interact.get({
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

export function getPostInteractMutationKey() {
  return ['interact', '/interact', 'POST'] as const
}

export function getPostInteractMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.interact.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.interact.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.interact.post>[0]
      options?: Parameters<typeof client.interact.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInteractMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.interact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInteract<
  TError = Exclude<Awaited<ReturnType<typeof client.interact.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.interact.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.interact.post>[0]
            options?: Parameters<typeof client.interact.post>[1]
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
  const mutationDefaults = getPostInteractMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInteractSessionIdExecuteMutationKey() {
  return ['interact', '/interact/{sessionId}/execute', 'POST'] as const
}

export function getPostInteractSessionIdExecuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.interact>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.interact>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.interact>['execute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.interact>['execute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.interact>['execute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInteractSessionIdExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.interact(toValue(params)).execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInteractSessionIdExecute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.interact>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.interact>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.interact>['execute']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.interact>['execute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.interact>['execute']['post']>[1]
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
  const mutationDefaults = getPostInteractSessionIdExecuteMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteInteractSessionIdMutationKey() {
  return ['interact', '/interact/{sessionId}', 'DELETE'] as const
}

export function getDeleteInteractSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.interact>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.interact>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.interact>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.interact>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.interact>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInteractSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.interact(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInteractSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.interact>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.interact>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.interact>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.interact>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.interact>['delete']>[1]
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
  const mutationDefaults = getDeleteInteractSessionIdMutationOptions<TError, TOnMutateResult>(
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

export function getScrapeJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.scrape>[0]>,
) {
  return ['scrape', '/scrape/{jobId}', toValue(params)] as const
}

export function getScrapeJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scrape>[0]>,
  options?: Parameters<ReturnType<typeof client.scrape>['get']>[0],
) {
  return {
    queryKey: computed(() => getScrapeJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .scrape(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useScrapeJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrape>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scrape>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scrape>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrape>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrape>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScrapeJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scrape>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getScrapeJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .scrape(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSearchJobIdFeedbackMutationKey() {
  return ['search', '/search/{jobId}/feedback', 'POST'] as const
}

export function getPostSearchJobIdFeedbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search>['feedback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.search>['feedback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.search>['feedback']['post']>[0]
      options?: Parameters<ReturnType<typeof client.search>['feedback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchJobIdFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search(toValue(params)).feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchJobIdFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search>['feedback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['feedback']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.search>['feedback']['post']>[0]
            options?: Parameters<ReturnType<typeof client.search>['feedback']['post']>[1]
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
  const mutationDefaults = getPostSearchJobIdFeedbackMutationOptions<TError, TOnMutateResult>(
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

export function getPostSupportAskMutationKey() {
  return ['support', '/support/ask', 'POST'] as const
}

export function getPostSupportAskMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.support.ask.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.support.ask.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.support.ask.post>[0]
      options?: Parameters<typeof client.support.ask.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSupportAskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.support.ask.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSupportAsk<
  TError = Exclude<Awaited<ReturnType<typeof client.support.ask.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.support.ask.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.support.ask.post>[0]
            options?: Parameters<typeof client.support.ask.post>[1]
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
  const mutationDefaults = getPostSupportAskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchResearchPapersQueryKey(
  options: Parameters<typeof client.search.research.papers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/research/papers', keyArgs] as const
}

export function getSearchResearchPapersQueryOptions(
  options: Parameters<typeof client.search.research.papers.get>[0],
) {
  return {
    queryKey: getSearchResearchPapersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.research.papers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchResearchPapers<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.research.papers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.research.papers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.research.papers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.research.papers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchResearchPapersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.research.papers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchResearchPapersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.research.papers.get({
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

export function getSearchResearchPapersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.search.research.papers>[0]>,
  options?: Parameters<ReturnType<typeof client.search.research.papers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/research/papers/{id}', toValue(params), keyArgs] as const
}

export function getSearchResearchPapersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.search.research.papers>[0]>,
  options?: Parameters<ReturnType<typeof client.search.research.papers>['get']>[0],
) {
  return {
    queryKey: computed(() => getSearchResearchPapersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.research
        .papers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSearchResearchPapersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.search.research.papers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchResearchPapersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.search.research.papers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSearchResearchPapersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.research
          .papers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchResearchPapersIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.search.research.papers>[0]>,
  options: Parameters<ReturnType<typeof client.search.research.papers>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/research/papers/{id}/similar', toValue(params), keyArgs] as const
}

export function getSearchResearchPapersIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.search.research.papers>[0]>,
  options: Parameters<ReturnType<typeof client.search.research.papers>['similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getSearchResearchPapersIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.research
        .papers(toValue(params))
        .similar.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSearchResearchPapersIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.search.research.papers>['similar']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.search.research.papers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search.research.papers>['similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchResearchPapersIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.search.research.papers>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSearchResearchPapersIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.research
          .papers(toValue(params))
          .similar.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchDeveloperQueryKey(
  options: Parameters<typeof client.search.developer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/developer', keyArgs] as const
}

export function getSearchDeveloperQueryOptions(
  options: Parameters<typeof client.search.developer.get>[0],
) {
  return {
    queryKey: getSearchDeveloperQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.developer.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchDeveloper<
  TData = Extract<Awaited<ReturnType<typeof client.search.developer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.developer.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.developer.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.developer.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchDeveloperQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.developer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchDeveloperQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.developer.get({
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

export function getPostSearchDeveloperMutationKey() {
  return ['search', '/search/developer', 'POST'] as const
}

export function getPostSearchDeveloperMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.developer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.developer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.developer.post>[0]
      options?: Parameters<typeof client.search.developer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchDeveloperMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.developer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchDeveloper<
  TError = Exclude<Awaited<ReturnType<typeof client.search.developer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.developer.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.search.developer.post>[0]
            options?: Parameters<typeof client.search.developer.post>[1]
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
  const mutationDefaults = getPostSearchDeveloperMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchGovQueryKey(options: Parameters<typeof client.search.gov.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/gov', keyArgs] as const
}

export function getSearchGovQueryOptions(options: Parameters<typeof client.search.gov.get>[0]) {
  return {
    queryKey: getSearchGovQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.gov.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchGov<
  TData = Extract<Awaited<ReturnType<typeof client.search.gov.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.gov.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.gov.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.gov.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchGovQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.gov.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchGovQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.gov.get({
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

export function getPostSearchGovMutationKey() {
  return ['search', '/search/gov', 'POST'] as const
}

export function getPostSearchGovMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.gov.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.gov.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.gov.post>[0]
      options?: Parameters<typeof client.search.gov.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchGovMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.gov.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchGov<
  TError = Exclude<Awaited<ReturnType<typeof client.search.gov.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.search.gov.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.search.gov.post>[0]
            options?: Parameters<typeof client.search.gov.post>[1]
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
  const mutationDefaults = getPostSearchGovMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFeedbackMutationKey() {
  return ['feedback', '/feedback', 'POST'] as const
}

export function getPostFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.feedback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.feedback.post>[0]
      options?: Parameters<typeof client.feedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.feedback.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.feedback.post>[0]
            options?: Parameters<typeof client.feedback.post>[1]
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
  const mutationDefaults = getPostFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamThreatProtectionQueryKey() {
  return ['team', '/team/threat-protection'] as const
}

export function getTeamThreatProtectionQueryOptions(
  options?: Parameters<(typeof client.team)['threat-protection']['get']>[0],
) {
  return {
    queryKey: getTeamThreatProtectionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.team['threat-protection'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamThreatProtection<
  TData = Extract<
    Awaited<ReturnType<(typeof client.team)['threat-protection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.team)['threat-protection']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.team)['threat-protection']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.team)['threat-protection']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamThreatProtectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.team)['threat-protection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamThreatProtectionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.team['threat-protection'].get({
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

export function getPutTeamThreatProtectionMutationKey() {
  return ['team', '/team/threat-protection', 'PUT'] as const
}

export function getPutTeamThreatProtectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.team)['threat-protection']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.team)['threat-protection']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.team)['threat-protection']['put']>[0]
      options?: Parameters<(typeof client.team)['threat-protection']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamThreatProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.team['threat-protection'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamThreatProtection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.team)['threat-protection']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.team)['threat-protection']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.team)['threat-protection']['put']>[0]
            options?: Parameters<(typeof client.team)['threat-protection']['put']>[1]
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
  const mutationDefaults = getPutTeamThreatProtectionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
