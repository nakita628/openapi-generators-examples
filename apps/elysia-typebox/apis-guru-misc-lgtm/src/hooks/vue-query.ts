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

export function getAnalysesKey() {
  return ['analyses'] as const
}

export function getCodereviewsKey() {
  return ['codereviews'] as const
}

export function getIssuesKey() {
  return ['issues'] as const
}

export function getOpenapiKey() {
  return ['openapi'] as const
}

export function getOperationsKey() {
  return ['operations'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getQueryjobsKey() {
  return ['queryjobs'] as const
}

export function getSnapshotsKey() {
  return ['snapshots'] as const
}

export function getSystemKey() {
  return ['system'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function getAnalysesAnalysisIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
) {
  return ['analyses', '/analyses/{analysis-id}', toValue(params)] as const
}

export function getAnalysesAnalysisIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  options?: Parameters<ReturnType<typeof client.analyses>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalysesAnalysisIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesAnalysisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analyses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.analyses>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analyses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analyses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalysesAnalysisIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analyses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalysesAnalysisIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalysesAnalysisIdAlertsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  options?: Parameters<ReturnType<typeof client.analyses>['alerts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analyses', '/analyses/{analysis-id}/alerts', toValue(params), keyArgs] as const
}

export function getAnalysesAnalysisIdAlertsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  options?: Parameters<ReturnType<typeof client.analyses>['alerts']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalysesAnalysisIdAlertsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))
        .alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesAnalysisIdAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analyses>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analyses>['alerts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analyses>['alerts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analyses>['alerts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalysesAnalysisIdAlertsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analyses>['alerts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalysesAnalysisIdAlertsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))
          .alerts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAnalysesProjectIdMutationKey() {
  return ['analyses', '/analyses/{project-id}', 'POST'] as const
}

export function getPostAnalysesProjectIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.analyses>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analyses>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.analyses>['post']>[0]
      options: Parameters<ReturnType<typeof client.analyses>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalysesProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analyses(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalysesProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.analyses>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analyses>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.analyses>['post']>[0]
            options: Parameters<ReturnType<typeof client.analyses>['post']>[1]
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
  const mutationDefaults = getPostAnalysesProjectIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnalysesProjectIdCommitsCommitIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>['commits']>[0]>,
) {
  return [
    'analyses',
    '/analyses/{project-id}/commits/{commit-id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAnalysesProjectIdCommitsCommitIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>['commits']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalysesProjectIdCommitsCommitIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyses(toValue(params))
        .commits(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalysesProjectIdCommitsCommitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyses>['commits']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalysesProjectIdCommitsCommitIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalysesProjectIdCommitsCommitIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyses(toValue(params))
          .commits(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCodereviewsProjectIdMutationKey() {
  return ['codereviews', '/codereviews/{project-id}', 'POST'] as const
}

export function getPostCodereviewsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.codereviews>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.codereviews>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.codereviews>['post']>[0]
      options: Parameters<ReturnType<typeof client.codereviews>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCodereviewsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.codereviews(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCodereviewsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.codereviews>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.codereviews>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.codereviews>['post']>[0]
            options: Parameters<ReturnType<typeof client.codereviews>['post']>[1]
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
  const mutationDefaults = getPostCodereviewsProjectIdMutationOptions<TError, TOnMutateResult>(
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

export function getCodereviewsReviewIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.codereviews>[0]>,
) {
  return ['codereviews', '/codereviews/{review-id}', toValue(params)] as const
}

export function getCodereviewsReviewIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.codereviews>[0]>,
  options?: Parameters<ReturnType<typeof client.codereviews>['get']>[0],
) {
  return {
    queryKey: computed(() => getCodereviewsReviewIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .codereviews(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCodereviewsReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.codereviews>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCodereviewsReviewIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.codereviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCodereviewsReviewIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .codereviews(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIssuesProjectIdAlertKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.issues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.issues>>[0]>,
) {
  return ['issues', '/issues/{project-id}/{alert-key}', toValue(params), toValue(params2)] as const
}

export function getIssuesProjectIdAlertKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.issues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.issues>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.issues>>['get']>[0],
) {
  return {
    queryKey: computed(() => getIssuesProjectIdAlertKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .issues(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIssuesProjectIdAlertKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.issues>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.issues>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.issues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.issues>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.issues>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.issues>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIssuesProjectIdAlertKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.issues>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIssuesProjectIdAlertKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .issues(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOpenapiQueryKey() {
  return ['openapi', '/openapi'] as const
}

export function getOpenapiQueryOptions(options?: Parameters<typeof client.openapi.get>[0]) {
  return {
    queryKey: getOpenapiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.openapi.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOpenapi<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
          ReturnType<typeof getOpenapiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openapi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOpenapiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.openapi.get({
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

export function getOperationsOperationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.operations>[0]>,
) {
  return ['operations', '/operations/{operation-id}', toValue(params)] as const
}

export function getOperationsOperationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.operations>[0]>,
  options?: Parameters<ReturnType<typeof client.operations>['get']>[0],
) {
  return {
    queryKey: computed(() => getOperationsOperationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .operations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOperationsOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.operations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationsOperationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.operations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOperationsOperationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .operations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsQueryKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
}

export function getProjectsQueryOptions(options?: Parameters<typeof client.projects.get>[0]) {
  return {
    queryKey: getProjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.projects.get({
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

export function getPostProjectsMutationKey() {
  return ['projects', '/projects', 'POST'] as const
}

export function getPostProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.projects.post>[0]
      options: Parameters<typeof client.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.projects.post>[0]
            options: Parameters<typeof client.projects.post>[1]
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
  const mutationDefaults = getPostProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{project-id}', toValue(params)] as const
}

export function getProjectsProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdMutationKey() {
  return ['projects', '/projects/{project-id}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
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
  const mutationDefaults = getDeleteProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectIdSettingsAnalysisConfigurationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.projects>['settings']['analysis-configuration']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{project-id}/settings/analysis-configuration',
    toValue(params),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdSettingsAnalysisConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.projects>['settings']['analysis-configuration']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdSettingsAnalysisConfigurationQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .settings['analysis-configuration'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdSettingsAnalysisConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['settings']['analysis-configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['settings']['analysis-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.projects>['settings']['analysis-configuration']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.projects>['settings']['analysis-configuration']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdSettingsAnalysisConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.projects>['settings']['analysis-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdSettingsAnalysisConfigurationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .settings['analysis-configuration'].get({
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

export function getPutProjectsProjectIdSettingsAnalysisConfigurationMutationKey() {
  return ['projects', '/projects/{project-id}/settings/analysis-configuration', 'PUT'] as const
}

export function getPutProjectsProjectIdSettingsAnalysisConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['settings']['analysis-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.projects>['settings']['analysis-configuration']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.projects>['settings']['analysis-configuration']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.projects>['settings']['analysis-configuration']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdSettingsAnalysisConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .settings['analysis-configuration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdSettingsAnalysisConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['settings']['analysis-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.projects>['settings']['analysis-configuration']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.projects>['settings']['analysis-configuration']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['settings']['analysis-configuration']['put']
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
  const mutationDefaults = getPutProjectsProjectIdSettingsAnalysisConfigurationMutationOptions<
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

export function getProjectsProviderOrgNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.projects>>>[0]>,
) {
  return [
    'projects',
    '/projects/{provider}/{org}/{name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getProjectsProviderOrgNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.projects>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProviderOrgNameQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProviderOrgName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.projects>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProviderOrgNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProviderOrgNameQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostQueryjobsMutationKey() {
  return ['queryjobs', '/queryjobs', 'POST'] as const
}

export function getPostQueryjobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.queryjobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.queryjobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.queryjobs.post>[0]
      options: Parameters<typeof client.queryjobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryjobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queryjobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueryjobs<
  TError = Exclude<Awaited<ReturnType<typeof client.queryjobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.queryjobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.queryjobs.post>[0]
            options: Parameters<typeof client.queryjobs.post>[1]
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
  const mutationDefaults = getPostQueryjobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQueryjobsQueryjobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queryjobs>[0]>,
) {
  return ['queryjobs', '/queryjobs/{queryjob-id}', toValue(params)] as const
}

export function getQueryjobsQueryjobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queryjobs>[0]>,
  options?: Parameters<ReturnType<typeof client.queryjobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getQueryjobsQueryjobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queryjobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueryjobsQueryjobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queryjobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queryjobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queryjobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queryjobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queryjobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueryjobsQueryjobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queryjobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueryjobsQueryjobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queryjobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueryjobsQueryjobIdResultsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queryjobs>[0]>,
  options?: Parameters<ReturnType<typeof client.queryjobs>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queryjobs', '/queryjobs/{queryjob-id}/results', toValue(params), keyArgs] as const
}

export function getQueryjobsQueryjobIdResultsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queryjobs>[0]>,
  options?: Parameters<ReturnType<typeof client.queryjobs>['results']['get']>[0],
) {
  return {
    queryKey: computed(() => getQueryjobsQueryjobIdResultsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queryjobs(toValue(params))
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueryjobsQueryjobIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queryjobs>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queryjobs>['results']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queryjobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queryjobs>['results']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queryjobs>['results']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueryjobsQueryjobIdResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queryjobs>['results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueryjobsQueryjobIdResultsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queryjobs(toValue(params))
          .results.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueryjobsQueryjobIdResultsProjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queryjobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queryjobs>['results']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'queryjobs',
    '/queryjobs/{queryjob-id}/results/{project-id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getQueryjobsQueryjobIdResultsProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queryjobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queryjobs>['results']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getQueryjobsQueryjobIdResultsProjectIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queryjobs(toValue(params))
        .results(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueryjobsQueryjobIdResultsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queryjobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queryjobs>['results']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueryjobsQueryjobIdResultsProjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getQueryjobsQueryjobIdResultsProjectIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queryjobs(toValue(params))
          .results(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSnapshotsUploadsSessionIdMutationKey() {
  return ['snapshots', '/snapshots/uploads/{session-id}', 'PUT'] as const
}

export function getPutSnapshotsUploadsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.snapshots.uploads>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.snapshots.uploads>['put']>[0]
      options?: Parameters<ReturnType<typeof client.snapshots.uploads>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSnapshotsUploadsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snapshots.uploads(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSnapshotsUploadsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots.uploads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.snapshots.uploads>['put']>[0]
            options?: Parameters<ReturnType<typeof client.snapshots.uploads>['put']>[1]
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
  const mutationDefaults = getPutSnapshotsUploadsSessionIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostSnapshotsUploadsSessionIdMutationKey() {
  return ['snapshots', '/snapshots/uploads/{session-id}', 'POST'] as const
}

export function getPostSnapshotsUploadsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.snapshots.uploads>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.snapshots.uploads>['post']>[0]
      options?: Parameters<ReturnType<typeof client.snapshots.uploads>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSnapshotsUploadsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snapshots.uploads(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSnapshotsUploadsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots.uploads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.snapshots.uploads>['post']>[0]
            options?: Parameters<ReturnType<typeof client.snapshots.uploads>['post']>[1]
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
  const mutationDefaults = getPostSnapshotsUploadsSessionIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSnapshotsUploadsSessionIdMutationKey() {
  return ['snapshots', '/snapshots/uploads/{session-id}', 'DELETE'] as const
}

export function getDeleteSnapshotsUploadsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.snapshots.uploads>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.snapshots.uploads>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.snapshots.uploads>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSnapshotsUploadsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snapshots.uploads(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSnapshotsUploadsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots.uploads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.snapshots.uploads>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.snapshots.uploads>['delete']>[1]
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
  const mutationDefaults = getDeleteSnapshotsUploadsSessionIdMutationOptions<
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

export function getSnapshotsProjectIdLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.snapshots>>[0]>,
) {
  return [
    'snapshots',
    '/snapshots/{project-id}/{language}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSnapshotsProjectIdLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.snapshots>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.snapshots>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSnapshotsProjectIdLanguageQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .snapshots(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSnapshotsProjectIdLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.snapshots>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSnapshotsProjectIdLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.snapshots>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSnapshotsProjectIdLanguageQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .snapshots(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSnapshotsProjectIdLanguageMutationKey() {
  return ['snapshots', '/snapshots/{project-id}/{language}', 'POST'] as const
}

export function getPostSnapshotsProjectIdLanguageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.snapshots>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.snapshots>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.snapshots>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSnapshotsProjectIdLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .snapshots(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSnapshotsProjectIdLanguage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.snapshots>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.snapshots>>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.snapshots>>['post']>[1]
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
  const mutationDefaults = getPostSnapshotsProjectIdLanguageMutationOptions<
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

export function getSystemHealthQueryKey() {
  return ['system', '/system/health'] as const
}

export function getSystemHealthQueryOptions(
  options?: Parameters<typeof client.system.health.get>[0],
) {
  return {
    queryKey: getSystemHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemHealth<
  TData = Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.health.get({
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

export function getSystemMetricsQueryKey() {
  return ['system', '/system/metrics'] as const
}

export function getSystemMetricsQueryOptions(
  options?: Parameters<typeof client.system.metrics.get>[0],
) {
  return {
    queryKey: getSystemMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.system.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.metrics.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.metrics.get({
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

export function getSystemMetricsMetricIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.system.metrics>[0]>,
) {
  return ['system', '/system/metrics/{metric-id}', toValue(params)] as const
}

export function getSystemMetricsMetricIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.system.metrics>[0]>,
  options?: Parameters<ReturnType<typeof client.system.metrics>['get']>[0],
) {
  return {
    queryKey: computed(() => getSystemMetricsMetricIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system
        .metrics(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSystemMetricsMetricId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.system.metrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.metrics>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.metrics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.metrics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.metrics>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemMetricsMetricIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.system.metrics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSystemMetricsMetricIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system
          .metrics(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
