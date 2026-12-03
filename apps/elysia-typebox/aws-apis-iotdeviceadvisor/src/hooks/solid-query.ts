import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getSuiteDefinitionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.get>>['error'], null>,
>(options?: Parameters<typeof client.suiteDefinitions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSuiteDefinitionsQueryKey>
  >({
    queryKey: getSuiteDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suiteDefinitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSuiteDefinitions<
  TData = Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSuiteDefinitionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suiteDefinitions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSuiteDefinitionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSuiteDefinitions<
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSuiteDefinitionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSuiteDefinitionsSuiteDefinitionIdQueryKey(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.suiteDefinitions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}', params, keyArgs] as const
}

export function getSuiteDefinitionsSuiteDefinitionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.suiteDefinitions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdQueryKey>
  >({
    queryKey: getSuiteDefinitionsSuiteDefinitionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .suiteDefinitions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSuiteDefinitionsSuiteDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.suiteDefinitions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suiteDefinitions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSuiteDefinitionsSuiteDefinitionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.suiteDefinitions>[0]) {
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
      const { data, error } = await client.suiteDefinitions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSuiteDefinitionsSuiteDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.suiteDefinitions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSuiteDefinitionsSuiteDefinitionIdMutationOptions<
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

export function getPatchSuiteDefinitionsSuiteDefinitionIdMutationKey() {
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}', 'PATCH'] as const
}

export function getPatchSuiteDefinitionsSuiteDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.suiteDefinitions>[0]) {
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
      const { data, error } = await client.suiteDefinitions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSuiteDefinitionsSuiteDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.suiteDefinitions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSuiteDefinitionsSuiteDefinitionIdMutationOptions<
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

export function getEndpointQueryKey(options?: Parameters<typeof client.endpoint.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoint', '/endpoint', keyArgs] as const
}

export function getEndpointQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint.get>>['error'], null>,
>(options?: Parameters<typeof client.endpoint.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointQueryKey>
  >({
    queryKey: getEndpointQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.endpoint.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEndpoint<
  TData = Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEndpointQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoint.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEndpointQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryKey(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
) {
  return [
    'suiteDefinitions',
    '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}',
    params,
    params2,
  ] as const
}

export function getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryOptions<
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
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryKey>
  >({
    queryKey: getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .suiteDefinitions(params)
        .suiteRuns(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunId<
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
  params: () => Parameters<typeof client.suiteDefinitions>[0],
  params2: () => Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryKey(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
) {
  return [
    'suiteDefinitions',
    '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}/report',
    params,
    params2,
  ] as const
}

export function getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryOptions<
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
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryKey>
  >({
    queryKey: getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .suiteDefinitions(params)
        .suiteRuns(params2)
        .report.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReport<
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
  params: () => Parameters<typeof client.suiteDefinitions>[0],
  params2: () => Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSuiteRunsQueryKey(options?: Parameters<typeof client.suiteRuns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suiteRuns', '/suiteRuns', keyArgs] as const
}

export function getSuiteRunsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suiteRuns.get>>['error'], null>,
>(options?: Parameters<typeof client.suiteRuns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSuiteRunsQueryKey>
  >({
    queryKey: getSuiteRunsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suiteRuns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSuiteRuns<
  TData = Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suiteRuns.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSuiteRunsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suiteRuns.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSuiteRunsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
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
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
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

export function getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsMutationKey() {
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}/suiteRuns', 'POST'] as const
}

export function getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.suiteDefinitions>[0]) {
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
      const { data, error } = await client.suiteDefinitions(params).suiteRuns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSuiteDefinitionsSuiteDefinitionIdSuiteRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.suiteDefinitions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsMutationOptions<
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
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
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
        .suiteDefinitions(params)
        .suiteRuns(params2)
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStop<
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
  params: () => Parameters<typeof client.suiteDefinitions>[0],
  params2: () => Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopMutationOptions<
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
