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

export function getEndpointKey() {
  return ['endpoint'] as const
}

export function getSuiteDefinitionsKey() {
  return ['suiteDefinitions'] as const
}

export function getSuiteRunsKey() {
  return ['suiteRuns'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getSuiteDefinitionsQueryKey(
  options?: Parameters<typeof client.suiteDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suiteDefinitions', '/suiteDefinitions', keyArgs] as const
}

export function getSuiteDefinitionsQueryOptions(
  options?: Parameters<typeof client.suiteDefinitions.get>[0],
) {
  return {
    queryKey: getSuiteDefinitionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.suiteDefinitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSuiteDefinitions<
  TData = Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
          ReturnType<typeof getSuiteDefinitionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suiteDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSuiteDefinitionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.suiteDefinitions.get({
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

export function getPostSuiteDefinitionsMutationKey() {
  return ['suiteDefinitions', '/suiteDefinitions', 'POST'] as const
}

export function getPostSuiteDefinitionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.suiteDefinitions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.suiteDefinitions.post>[0]
      options?: Parameters<typeof client.suiteDefinitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuiteDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suiteDefinitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuiteDefinitions<
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.suiteDefinitions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.suiteDefinitions.post>[0]
            options?: Parameters<typeof client.suiteDefinitions.post>[1]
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
  const mutationDefaults = getPostSuiteDefinitionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSuiteDefinitionsSuiteDefinitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  options?: Parameters<ReturnType<typeof client.suiteDefinitions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'suiteDefinitions',
    '/suiteDefinitions/{suiteDefinitionId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSuiteDefinitionsSuiteDefinitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  options?: Parameters<ReturnType<typeof client.suiteDefinitions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSuiteDefinitionsSuiteDefinitionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .suiteDefinitions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSuiteDefinitionsSuiteDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suiteDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSuiteDefinitionsSuiteDefinitionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .suiteDefinitions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSuiteDefinitionsSuiteDefinitionIdMutationKey() {
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}', 'DELETE'] as const
}

export function getDeleteSuiteDefinitionsSuiteDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSuiteDefinitionsSuiteDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suiteDefinitions(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSuiteDefinitionsSuiteDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[1]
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
  const mutationDefaults = getDeleteSuiteDefinitionsSuiteDefinitionIdMutationOptions<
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

export function getPatchSuiteDefinitionsSuiteDefinitionIdMutationKey() {
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}', 'PATCH'] as const
}

export function getPatchSuiteDefinitionsSuiteDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSuiteDefinitionsSuiteDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suiteDefinitions(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSuiteDefinitionsSuiteDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[1]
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
  const mutationDefaults = getPatchSuiteDefinitionsSuiteDefinitionIdMutationOptions<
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

export function getEndpointQueryKey(options?: Parameters<typeof client.endpoint.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoint', '/endpoint', keyArgs] as const
}

export function getEndpointQueryOptions(options?: Parameters<typeof client.endpoint.get>[0]) {
  return {
    queryKey: getEndpointQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.endpoint.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEndpoint<
  TData = Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
          ReturnType<typeof getEndpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoint.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEndpointQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.endpoint.get({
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

export function getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0]>,
) {
  return [
    'suiteDefinitions',
    '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .suiteDefinitions(toValue(params))
        .suiteRuns(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .suiteDefinitions(toValue(params))
          .suiteRuns(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0]>,
) {
  return [
    'suiteDefinitions',
    '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}/report',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .suiteDefinitions(toValue(params))
        .suiteRuns(toValue(params2))
        .report.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReport<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .suiteDefinitions(toValue(params))
          .suiteRuns(toValue(params2))
          .report.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSuiteRunsQueryKey(options?: Parameters<typeof client.suiteRuns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suiteRuns', '/suiteRuns', keyArgs] as const
}

export function getSuiteRunsQueryOptions(options?: Parameters<typeof client.suiteRuns.get>[0]) {
  return {
    queryKey: getSuiteRunsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.suiteRuns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSuiteRuns<
  TData = Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suiteRuns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
          ReturnType<typeof getSuiteRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suiteRuns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSuiteRunsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.suiteRuns.get({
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

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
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
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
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

export function getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsMutationKey() {
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}/suiteRuns', 'POST'] as const
}

export function getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .suiteDefinitions(toValue(params))
        .suiteRuns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuiteDefinitionsSuiteDefinitionIdSuiteRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[1]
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
  const mutationDefaults = getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsMutationOptions<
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

export function getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopMutationKey() {
  return [
    'suiteDefinitions',
    '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}/stop',
    'POST',
  ] as const
}

export function getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .suiteDefinitions(toValue(params))
        .suiteRuns(toValue(params2))
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.suiteDefinitions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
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
    getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopMutationOptions<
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
