import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getActionsKey() {
  return ['actions'] as const
}

export function getExperimentTemplatesKey() {
  return ['experimentTemplates'] as const
}

export function getExperimentsKey() {
  return ['experiments'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTargetResourceTypesKey() {
  return ['targetResourceTypes'] as const
}

export function getExperimentTemplatesQueryKey(
  options?: Parameters<typeof client.experimentTemplates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['experimentTemplates', '/experimentTemplates', keyArgs] as const
}

export function getExperimentTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.experimentTemplates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.experimentTemplates.get>>['error'], null>,
>(options?: Parameters<typeof client.experimentTemplates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.experimentTemplates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExperimentTemplatesQueryKey>
  >({
    queryKey: getExperimentTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.experimentTemplates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createExperimentTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.experimentTemplates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.experimentTemplates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.experimentTemplates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExperimentTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.experimentTemplates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExperimentTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostExperimentTemplatesMutationKey() {
  return ['experimentTemplates', '/experimentTemplates', 'POST'] as const
}

export function getPostExperimentTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.experimentTemplates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.experimentTemplates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.experimentTemplates.post>[0]
      options?: Parameters<typeof client.experimentTemplates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExperimentTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.experimentTemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExperimentTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.experimentTemplates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.experimentTemplates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.experimentTemplates.post>[0]
            options?: Parameters<typeof client.experimentTemplates.post>[1]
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
    const mutationDefaults = getPostExperimentTemplatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getExperimentTemplatesIdQueryKey(
  params: Parameters<typeof client.experimentTemplates>[0],
) {
  return ['experimentTemplates', '/experimentTemplates/{id}', params] as const
}

export function getExperimentTemplatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.experimentTemplates>[0],
  options?: Parameters<ReturnType<typeof client.experimentTemplates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExperimentTemplatesIdQueryKey>
  >({
    queryKey: getExperimentTemplatesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .experimentTemplates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createExperimentTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.experimentTemplates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExperimentTemplatesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.experimentTemplates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExperimentTemplatesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteExperimentTemplatesIdMutationKey() {
  return ['experimentTemplates', '/experimentTemplates/{id}', 'DELETE'] as const
}

export function getDeleteExperimentTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.experimentTemplates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.experimentTemplates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.experimentTemplates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExperimentTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.experimentTemplates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteExperimentTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.experimentTemplates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.experimentTemplates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.experimentTemplates>['delete']>[1]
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
    const mutationDefaults = getDeleteExperimentTemplatesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchExperimentTemplatesIdMutationKey() {
  return ['experimentTemplates', '/experimentTemplates/{id}', 'PATCH'] as const
}

export function getPatchExperimentTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.experimentTemplates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.experimentTemplates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.experimentTemplates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExperimentTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.experimentTemplates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchExperimentTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.experimentTemplates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.experimentTemplates>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.experimentTemplates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.experimentTemplates>['patch']>[1]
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
    const mutationDefaults = getPatchExperimentTemplatesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionsIdQueryKey(params: Parameters<typeof client.actions>[0]) {
  return ['actions', '/actions/{id}', params] as const
}

export function getActionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.actions>[0],
  options?: Parameters<ReturnType<typeof client.actions>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionsIdQueryKey>
  >({
    queryKey: getActionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .actions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createActionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.actions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getExperimentsIdQueryKey(params: Parameters<typeof client.experiments>[0]) {
  return ['experiments', '/experiments/{id}', params] as const
}

export function getExperimentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.experiments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.experiments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.experiments>[0],
  options?: Parameters<ReturnType<typeof client.experiments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.experiments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExperimentsIdQueryKey>
  >({
    queryKey: getExperimentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .experiments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createExperimentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.experiments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.experiments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.experiments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.experiments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExperimentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.experiments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExperimentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteExperimentsIdMutationKey() {
  return ['experiments', '/experiments/{id}', 'DELETE'] as const
}

export function getDeleteExperimentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.experiments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.experiments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.experiments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.experiments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.experiments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExperimentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.experiments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteExperimentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.experiments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.experiments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.experiments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.experiments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.experiments>['delete']>[1]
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
    const mutationDefaults = getDeleteExperimentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTargetResourceTypesResourceTypeQueryKey(
  params: Parameters<typeof client.targetResourceTypes>[0],
) {
  return ['targetResourceTypes', '/targetResourceTypes/{resourceType}', params] as const
}

export function getTargetResourceTypesResourceTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targetResourceTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targetResourceTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targetResourceTypes>[0],
  options?: Parameters<ReturnType<typeof client.targetResourceTypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targetResourceTypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetResourceTypesResourceTypeQueryKey>
  >({
    queryKey: getTargetResourceTypesResourceTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targetResourceTypes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTargetResourceTypesResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targetResourceTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targetResourceTypes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.targetResourceTypes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.targetResourceTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTargetResourceTypesResourceTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targetResourceTypes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTargetResourceTypesResourceTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getActionsQueryKey(options?: Parameters<typeof client.actions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actions', '/actions', keyArgs] as const
}

export function getActionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actions.get>>['error'], null>,
>(options?: Parameters<typeof client.actions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionsQueryKey>
  >({
    queryKey: getActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActions<
  TData = Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.actions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getExperimentsQueryKey(options?: Parameters<typeof client.experiments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['experiments', '/experiments', keyArgs] as const
}

export function getExperimentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.experiments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.experiments.get>>['error'], null>,
>(options?: Parameters<typeof client.experiments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.experiments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExperimentsQueryKey>
  >({
    queryKey: getExperimentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.experiments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createExperiments<
  TData = Extract<Awaited<ReturnType<typeof client.experiments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.experiments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.experiments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getExperimentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.experiments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExperimentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostExperimentsMutationKey() {
  return ['experiments', '/experiments', 'POST'] as const
}

export function getPostExperimentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.experiments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.experiments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.experiments.post>[0]
      options?: Parameters<typeof client.experiments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExperimentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.experiments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExperiments<
  TError = Exclude<Awaited<ReturnType<typeof client.experiments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.experiments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.experiments.post>[0]
            options?: Parameters<typeof client.experiments.post>[1]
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
    const mutationDefaults = getPostExperimentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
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

export function getDeleteTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'DELETE'] as const
}

export function getDeleteTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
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
    const mutationDefaults = getDeleteTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTargetResourceTypesQueryKey(
  options?: Parameters<typeof client.targetResourceTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targetResourceTypes', '/targetResourceTypes', keyArgs] as const
}

export function getTargetResourceTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.targetResourceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targetResourceTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.targetResourceTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.targetResourceTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTargetResourceTypesQueryKey>
  >({
    queryKey: getTargetResourceTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.targetResourceTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTargetResourceTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.targetResourceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targetResourceTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.targetResourceTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTargetResourceTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targetResourceTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTargetResourceTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
