import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAnalysesAnalysisIdQueryKey(params: Parameters<typeof client.analyses>[0]) {
  return ['analyses', '/analyses/{analysis-id}', params] as const
}

export function getAnalysesAnalysisIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analyses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.analyses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.analyses>[0],
  options?: Parameters<ReturnType<typeof client.analyses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analyses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesAnalysisIdQueryKey>
  >({
    queryKey: getAnalysesAnalysisIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAnalysesAnalysisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analyses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.analyses>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.analyses>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analyses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalysesAnalysisIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analyses>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesAnalysisIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAnalysesAnalysisIdAlertsQueryKey(
  params: Parameters<typeof client.analyses>[0],
  options?: Parameters<ReturnType<typeof client.analyses>['alerts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analyses', '/analyses/{analysis-id}/alerts', params, keyArgs] as const
}

export function getAnalysesAnalysisIdAlertsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analyses>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analyses>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  options?: Parameters<ReturnType<typeof client.analyses>['alerts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analyses>['alerts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesAnalysisIdAlertsQueryKey>
  >({
    queryKey: getAnalysesAnalysisIdAlertsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)
        .alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAnalysesAnalysisIdAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analyses>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analyses>['alerts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analyses>['alerts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalysesAnalysisIdAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analyses>['alerts']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesAnalysisIdAlertsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAnalysesProjectIdMutationKey() {
  return ['analyses', '/analyses/{project-id}', 'POST'] as const
}

export function getPostAnalysesProjectIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.analyses>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.analyses>[0]) {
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
      const { data, error } = await client.analyses(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAnalysesProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.analyses>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.analyses>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnalysesProjectIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAnalysesProjectIdCommitsCommitIdQueryKey(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>['commits']>[0],
) {
  return ['analyses', '/analyses/{project-id}/commits/{commit-id}', params, params2] as const
}

export function getAnalysesProjectIdCommitsCommitIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyses>[0],
  params2: Parameters<ReturnType<typeof client.analyses>['commits']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysesProjectIdCommitsCommitIdQueryKey>
  >({
    queryKey: getAnalysesProjectIdCommitsCommitIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .analyses(params)
        .commits(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAnalysesProjectIdCommitsCommitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analyses>[0],
  params2: () => Parameters<ReturnType<typeof client.analyses>['commits']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalysesProjectIdCommitsCommitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.analyses>['commits']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysesProjectIdCommitsCommitIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.codereviews>[0]) {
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
      const { data, error } = await client.codereviews(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCodereviewsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.codereviews>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCodereviewsProjectIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCodereviewsReviewIdQueryKey(params: Parameters<typeof client.codereviews>[0]) {
  return ['codereviews', '/codereviews/{review-id}', params] as const
}

export function getCodereviewsReviewIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.codereviews>[0],
  options?: Parameters<ReturnType<typeof client.codereviews>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCodereviewsReviewIdQueryKey>
  >({
    queryKey: getCodereviewsReviewIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .codereviews(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCodereviewsReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.codereviews>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCodereviewsReviewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.codereviews>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCodereviewsReviewIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getIssuesProjectIdAlertKeyQueryKey(
  params: Parameters<typeof client.issues>[0],
  params2: Parameters<ReturnType<typeof client.issues>>[0],
) {
  return ['issues', '/issues/{project-id}/{alert-key}', params, params2] as const
}

export function getIssuesProjectIdAlertKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.issues>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.issues>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.issues>[0],
  params2: Parameters<ReturnType<typeof client.issues>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.issues>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.issues>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIssuesProjectIdAlertKeyQueryKey>
  >({
    queryKey: getIssuesProjectIdAlertKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .issues(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIssuesProjectIdAlertKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.issues>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.issues>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.issues>[0],
  params2: () => Parameters<ReturnType<typeof client.issues>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.issues>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssuesProjectIdAlertKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.issues>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIssuesProjectIdAlertKeyQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getOpenapiQueryKey() {
  return ['openapi', '/openapi'] as const
}

export function getOpenapiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(options?: Parameters<typeof client.openapi.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenapiQueryKey>
  >({
    queryKey: getOpenapiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.openapi.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOpenapi<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOpenapiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openapi.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOpenapiQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getOperationsOperationIdQueryKey(params: Parameters<typeof client.operations>[0]) {
  return ['operations', '/operations/{operation-id}', params] as const
}

export function getOperationsOperationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.operations>[0],
  options?: Parameters<ReturnType<typeof client.operations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperationsOperationIdQueryKey>
  >({
    queryKey: getOperationsOperationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .operations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectOperationsOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.operations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.operations>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOperationsOperationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getProjectsQueryKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
}

export function getProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsQueryKey>
  >({
    queryKey: getProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.projects.post>[0]
          options: Parameters<typeof client.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProjectsProjectIdQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{project-id}', params] as const
}

export function getProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdQueryKey>
  >({
    queryKey: getProjectsProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsProjectIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProjectsProjectIdSettingsAnalysisConfigurationQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.projects>['settings']['analysis-configuration']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{project-id}/settings/analysis-configuration',
    params,
    keyArgs,
  ] as const
}

export function getProjectsProjectIdSettingsAnalysisConfigurationQueryOptions<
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
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.projects>['settings']['analysis-configuration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.projects>['settings']['analysis-configuration']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdSettingsAnalysisConfigurationQueryKey>
  >({
    queryKey: getProjectsProjectIdSettingsAnalysisConfigurationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .settings['analysis-configuration'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function injectProjectsProjectIdSettingsAnalysisConfiguration<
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
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getProjectsProjectIdSettingsAnalysisConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.projects>['settings']['analysis-configuration']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsProjectIdSettingsAnalysisConfigurationQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.projects>[0]) {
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
        .projects(params)
        .settings['analysis-configuration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutProjectsProjectIdSettingsAnalysisConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['settings']['analysis-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutProjectsProjectIdSettingsAnalysisConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProjectsProviderOrgNameQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>>[0],
) {
  return ['projects', '/projects/{provider}/{org}/{name}', params, params2, params3] as const
}

export function getProjectsProviderOrgNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProviderOrgNameQueryKey>
  >({
    queryKey: getProjectsProviderOrgNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProjectsProviderOrgName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.projects>>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProviderOrgNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.projects>>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsProviderOrgNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostQueryjobs<
  TError = Exclude<Awaited<ReturnType<typeof client.queryjobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.queryjobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.queryjobs.post>[0]
          options: Parameters<typeof client.queryjobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueryjobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getQueryjobsQueryjobIdQueryKey(params: Parameters<typeof client.queryjobs>[0]) {
  return ['queryjobs', '/queryjobs/{queryjob-id}', params] as const
}

export function getQueryjobsQueryjobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queryjobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queryjobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.queryjobs>[0],
  options?: Parameters<ReturnType<typeof client.queryjobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queryjobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueryjobsQueryjobIdQueryKey>
  >({
    queryKey: getQueryjobsQueryjobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queryjobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectQueryjobsQueryjobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queryjobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queryjobs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.queryjobs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.queryjobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueryjobsQueryjobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queryjobs>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQueryjobsQueryjobIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getQueryjobsQueryjobIdResultsQueryKey(
  params: Parameters<typeof client.queryjobs>[0],
  options?: Parameters<ReturnType<typeof client.queryjobs>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queryjobs', '/queryjobs/{queryjob-id}/results', params, keyArgs] as const
}

export function getQueryjobsQueryjobIdResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queryjobs>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queryjobs>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queryjobs>[0],
  options?: Parameters<ReturnType<typeof client.queryjobs>['results']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queryjobs>['results']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueryjobsQueryjobIdResultsQueryKey>
  >({
    queryKey: getQueryjobsQueryjobIdResultsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queryjobs(params)
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectQueryjobsQueryjobIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queryjobs>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queryjobs>['results']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.queryjobs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.queryjobs>['results']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueryjobsQueryjobIdResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queryjobs>['results']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQueryjobsQueryjobIdResultsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getQueryjobsQueryjobIdResultsProjectIdQueryKey(
  params: Parameters<typeof client.queryjobs>[0],
  params2: Parameters<ReturnType<typeof client.queryjobs>['results']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'queryjobs',
    '/queryjobs/{queryjob-id}/results/{project-id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getQueryjobsQueryjobIdResultsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queryjobs>[0],
  params2: Parameters<ReturnType<typeof client.queryjobs>['results']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueryjobsQueryjobIdResultsProjectIdQueryKey>
  >({
    queryKey: getQueryjobsQueryjobIdResultsProjectIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queryjobs(params)
        .results(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectQueryjobsQueryjobIdResultsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.queryjobs>[0],
  params2: () => Parameters<ReturnType<typeof client.queryjobs>['results']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueryjobsQueryjobIdResultsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.queryjobs>['results']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQueryjobsQueryjobIdResultsProjectIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.snapshots.uploads>[0]) {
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
      const { data, error } = await client.snapshots.uploads(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSnapshotsUploadsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snapshots.uploads>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSnapshotsUploadsSessionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.snapshots.uploads>[0]) {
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
      const { data, error } = await client.snapshots.uploads(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSnapshotsUploadsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snapshots.uploads>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSnapshotsUploadsSessionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.snapshots.uploads>[0]) {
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
      const { data, error } = await client.snapshots.uploads(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSnapshotsUploadsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots.uploads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snapshots.uploads>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSnapshotsUploadsSessionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSnapshotsProjectIdLanguageQueryKey(
  params: Parameters<typeof client.snapshots>[0],
  params2: Parameters<ReturnType<typeof client.snapshots>>[0],
) {
  return ['snapshots', '/snapshots/{project-id}/{language}', params, params2] as const
}

export function getSnapshotsProjectIdLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  params2: Parameters<ReturnType<typeof client.snapshots>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.snapshots>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnapshotsProjectIdLanguageQueryKey>
  >({
    queryKey: getSnapshotsProjectIdLanguageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snapshots(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSnapshotsProjectIdLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snapshots>[0],
  params2: () => Parameters<ReturnType<typeof client.snapshots>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnapshotsProjectIdLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.snapshots>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnapshotsProjectIdLanguageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<typeof client.snapshots>[0],
  params2: Parameters<ReturnType<typeof client.snapshots>>[0],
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
      const { data, error } = await client.snapshots(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSnapshotsProjectIdLanguage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.snapshots>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.snapshots>[0],
  params2: () => Parameters<ReturnType<typeof client.snapshots>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSnapshotsProjectIdLanguageMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSystemHealthQueryKey() {
  return ['system', '/system/health'] as const
}

export function getSystemHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.health.get>>['error'], null>,
>(options?: Parameters<typeof client.system.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemHealthQueryKey>
  >({
    queryKey: getSystemHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSystemHealth<
  TData = Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.health.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemHealthQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSystemMetricsQueryKey() {
  return ['system', '/system/metrics'] as const
}

export function getSystemMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.system.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemMetricsQueryKey>
  >({
    queryKey: getSystemMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSystemMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.system.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.metrics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.metrics.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemMetricsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSystemMetricsMetricIdQueryKey(
  params: Parameters<typeof client.system.metrics>[0],
) {
  return ['system', '/system/metrics/{metric-id}', params] as const
}

export function getSystemMetricsMetricIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.system.metrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.metrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.system.metrics>[0],
  options?: Parameters<ReturnType<typeof client.system.metrics>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.system.metrics>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemMetricsMetricIdQueryKey>
  >({
    queryKey: getSystemMetricsMetricIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system
        .metrics(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSystemMetricsMetricId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.system.metrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.metrics>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.system.metrics>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.system.metrics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSystemMetricsMetricIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.system.metrics>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSystemMetricsMetricIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}
