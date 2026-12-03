import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getDatasetsKey() {
  return ['datasets'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getProfileJobsKey() {
  return ['profileJobs'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getRecipeJobsKey() {
  return ['recipeJobs'] as const
}

export function getRecipeVersionsNameKey() {
  return ['recipeVersions#name'] as const
}

export function getRecipesKey() {
  return ['recipes'] as const
}

export function getRulesetsKey() {
  return ['rulesets'] as const
}

export function getSchedulesKey() {
  return ['schedules'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPostRecipesNameBatchDeleteRecipeVersionMutationKey() {
  return ['recipes', '/recipes/{name}/batchDeleteRecipeVersion', 'POST'] as const
}

export function getPostRecipesNameBatchDeleteRecipeVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.recipes>['batchDeleteRecipeVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['batchDeleteRecipeVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.recipes>['batchDeleteRecipeVersion']['post']>[0]
      options?: Parameters<ReturnType<typeof client.recipes>['batchDeleteRecipeVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipesNameBatchDeleteRecipeVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .recipes(params)
        .batchDeleteRecipeVersion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipesNameBatchDeleteRecipeVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.recipes>['batchDeleteRecipeVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.recipes>['batchDeleteRecipeVersion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.recipes>['batchDeleteRecipeVersion']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.recipes>['batchDeleteRecipeVersion']['post']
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
    const mutationDefaults = getPostRecipesNameBatchDeleteRecipeVersionMutationOptions<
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

export function getPostProfileJobsMutationKey() {
  return ['profileJobs', '/profileJobs', 'POST'] as const
}

export function getPostProfileJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.profileJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.profileJobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.profileJobs.post>[0]
      options?: Parameters<typeof client.profileJobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProfileJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.profileJobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProfileJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.profileJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.profileJobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.profileJobs.post>[0]
            options?: Parameters<typeof client.profileJobs.post>[1]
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
    const mutationDefaults = getPostProfileJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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
      options?: Parameters<typeof client.projects.post>[1]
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

export function createPostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.projects.post>[0]
            options?: Parameters<typeof client.projects.post>[1]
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
    const mutationDefaults = getPostProjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecipesQueryKey(options?: Parameters<typeof client.recipes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes', keyArgs] as const
}

export function getRecipesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.get>>['error'], null>,
>(options?: Parameters<typeof client.recipes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesQueryKey>
  >({
    queryKey: getRecipesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecipes<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRecipesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRecipesMutationKey() {
  return ['recipes', '/recipes', 'POST'] as const
}

export function getPostRecipesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.recipes.post>[0]
      options?: Parameters<typeof client.recipes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipes<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recipes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.recipes.post>[0]
            options?: Parameters<typeof client.recipes.post>[1]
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
    const mutationDefaults = getPostRecipesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRecipeJobsMutationKey() {
  return ['recipeJobs', '/recipeJobs', 'POST'] as const
}

export function getPostRecipeJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipeJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recipeJobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.recipeJobs.post>[0]
      options?: Parameters<typeof client.recipeJobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipeJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipeJobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipeJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.recipeJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recipeJobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.recipeJobs.post>[0]
            options?: Parameters<typeof client.recipeJobs.post>[1]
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
    const mutationDefaults = getPostRecipeJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRulesetsQueryKey(options?: Parameters<typeof client.rulesets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rulesets', '/rulesets', keyArgs] as const
}

export function getRulesetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rulesets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rulesets.get>>['error'], null>,
>(options?: Parameters<typeof client.rulesets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rulesets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRulesetsQueryKey>
  >({
    queryKey: getRulesetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rulesets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRulesets<
  TData = Extract<Awaited<ReturnType<typeof client.rulesets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rulesets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.rulesets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRulesetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rulesets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRulesetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRulesetsMutationKey() {
  return ['rulesets', '/rulesets', 'POST'] as const
}

export function getPostRulesetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rulesets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rulesets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rulesets.post>[0]
      options?: Parameters<typeof client.rulesets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRulesetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rulesets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRulesets<
  TError = Exclude<Awaited<ReturnType<typeof client.rulesets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rulesets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rulesets.post>[0]
            options?: Parameters<typeof client.rulesets.post>[1]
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
    const mutationDefaults = getPostRulesetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSchedulesQueryKey(options?: Parameters<typeof client.schedules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules', keyArgs] as const
}

export function getSchedulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.get>>['error'], null>,
>(options?: Parameters<typeof client.schedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesQueryKey>
  >({
    queryKey: getSchedulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSchedules<
  TData = Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSchedulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schedules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchedulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSchedulesMutationKey() {
  return ['schedules', '/schedules', 'POST'] as const
}

export function getPostSchedulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.schedules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.schedules.post>[0]
      options?: Parameters<typeof client.schedules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.schedules.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.schedules.post>[0]
            options?: Parameters<typeof client.schedules.post>[1]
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
    const mutationDefaults = getPostSchedulesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDatasetsNameQueryKey(params: Parameters<typeof client.datasets>[0]) {
  return ['datasets', '/datasets/{name}', params] as const
}

export function getDatasetsNameQueryOptions<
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
    ReturnType<typeof getDatasetsNameQueryKey>
  >({
    queryKey: getDatasetsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datasets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDatasetsName<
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
          ReturnType<typeof getDatasetsNameQueryKey>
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
    return { ...getDatasetsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutDatasetsNameMutationKey() {
  return ['datasets', '/datasets/{name}', 'PUT'] as const
}

export function getPutDatasetsNameMutationOptions<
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
    mutationKey: getPutDatasetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDatasetsName<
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
    const mutationDefaults = getPutDatasetsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDatasetsNameMutationKey() {
  return ['datasets', '/datasets/{name}', 'DELETE'] as const
}

export function getDeleteDatasetsNameMutationOptions<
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
    mutationKey: getDeleteDatasetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDatasetsName<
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
    const mutationDefaults = getDeleteDatasetsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getJobsNameQueryKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{name}', params] as const
}

export function getJobsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsNameQueryKey>
  >({
    queryKey: getJobsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createJobsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getJobsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJobsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteJobsNameMutationKey() {
  return ['jobs', '/jobs/{name}', 'DELETE'] as const
}

export function getDeleteJobsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteJobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteJobsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['delete']>[1]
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
    const mutationDefaults = getDeleteJobsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsNameQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{name}', params] as const
}

export function getProjectsNameQueryOptions<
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
    ReturnType<typeof getProjectsNameQueryKey>
  >({
    queryKey: getProjectsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutProjectsNameMutationKey() {
  return ['projects', '/projects/{name}', 'PUT'] as const
}

export function getPutProjectsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['put']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['put']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['put']>[1]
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
    const mutationDefaults = getPutProjectsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteProjectsNameMutationKey() {
  return ['projects', '/projects/{name}', 'DELETE'] as const
}

export function getDeleteProjectsNameMutationOptions<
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
    mutationKey: getDeleteProjectsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProjectsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRecipesNameRecipeVersionRecipeVersionMutationKey() {
  return ['recipes', '/recipes/{name}/recipeVersion/{recipeVersion}', 'DELETE'] as const
}

export function getDeleteRecipesNameRecipeVersionRecipeVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.recipes>['recipeVersion']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.recipes>[0],
  params2: Parameters<ReturnType<typeof client.recipes>['recipeVersion']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipes>['recipeVersion']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.recipes>['recipeVersion']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.recipes>['recipeVersion']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRecipesNameRecipeVersionRecipeVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .recipes(params)
        .recipeVersion(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRecipesNameRecipeVersionRecipeVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.recipes>['recipeVersion']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipes>[0],
  params2: () => Parameters<ReturnType<typeof client.recipes>['recipeVersion']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.recipes>['recipeVersion']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.recipes>['recipeVersion']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.recipes>['recipeVersion']>['delete']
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
    const mutationDefaults = getDeleteRecipesNameRecipeVersionRecipeVersionMutationOptions<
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

export function getRulesetsNameQueryKey(params: Parameters<typeof client.rulesets>[0]) {
  return ['rulesets', '/rulesets/{name}', params] as const
}

export function getRulesetsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rulesets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rulesets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rulesets>[0],
  options?: Parameters<ReturnType<typeof client.rulesets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rulesets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRulesetsNameQueryKey>
  >({
    queryKey: getRulesetsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rulesets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRulesetsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rulesets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rulesets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.rulesets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rulesets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRulesetsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rulesets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRulesetsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutRulesetsNameMutationKey() {
  return ['rulesets', '/rulesets/{name}', 'PUT'] as const
}

export function getPutRulesetsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rulesets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rulesets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rulesets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rulesets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.rulesets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRulesetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rulesets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRulesetsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rulesets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rulesets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rulesets>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rulesets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.rulesets>['put']>[1]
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
    const mutationDefaults = getPutRulesetsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRulesetsNameMutationKey() {
  return ['rulesets', '/rulesets/{name}', 'DELETE'] as const
}

export function getDeleteRulesetsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rulesets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rulesets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rulesets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rulesets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.rulesets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRulesetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rulesets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRulesetsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rulesets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rulesets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rulesets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.rulesets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.rulesets>['delete']>[1]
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
    const mutationDefaults = getDeleteRulesetsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSchedulesNameQueryKey(params: Parameters<typeof client.schedules>[0]) {
  return ['schedules', '/schedules/{name}', params] as const
}

export function getSchedulesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schedules>[0],
  options?: Parameters<ReturnType<typeof client.schedules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesNameQueryKey>
  >({
    queryKey: getSchedulesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schedules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSchedulesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedules>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.schedules>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSchedulesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schedules>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchedulesNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutSchedulesNameMutationKey() {
  return ['schedules', '/schedules/{name}', 'PUT'] as const
}

export function getPutSchedulesNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedules>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.schedules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.schedules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSchedulesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schedules(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSchedulesName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedules>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.schedules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedules>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.schedules>['put']>[0]
            options?: Parameters<ReturnType<typeof client.schedules>['put']>[1]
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
    const mutationDefaults = getPutSchedulesNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSchedulesNameMutationKey() {
  return ['schedules', '/schedules/{name}', 'DELETE'] as const
}

export function getDeleteSchedulesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.schedules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.schedules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSchedulesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schedules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSchedulesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.schedules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.schedules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.schedules>['delete']>[1]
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
    const mutationDefaults = getDeleteSchedulesNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getJobsNameJobRunRunIdQueryKey(
  params: Parameters<typeof client.jobs>[0],
  params2: Parameters<ReturnType<typeof client.jobs>['jobRun']>[0],
) {
  return ['jobs', '/jobs/{name}/jobRun/{runId}', params, params2] as const
}

export function getJobsNameJobRunRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['jobRun']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['jobRun']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  params2: Parameters<ReturnType<typeof client.jobs>['jobRun']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.jobs>['jobRun']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['jobRun']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobsNameJobRunRunIdQueryKey>
  >({
    queryKey: getJobsNameJobRunRunIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .jobRun(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createJobsNameJobRunRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['jobRun']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['jobRun']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.jobs>[0],
  params2: () => Parameters<ReturnType<typeof client.jobs>['jobRun']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.jobs>['jobRun']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getJobsNameJobRunRunIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.jobs>['jobRun']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getJobsNameJobRunRunIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRecipesNameQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{name}', params, keyArgs] as const
}

export function getRecipesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesNameQueryKey>
  >({
    queryKey: getRecipesNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.recipes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipesNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutRecipesNameMutationKey() {
  return ['recipes', '/recipes/{name}', 'PUT'] as const
}

export function getPutRecipesNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipes>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.recipes>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.recipes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.recipes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRecipesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRecipesName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.recipes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.recipes>['put']>[1]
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
    const mutationDefaults = getPutRecipesNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getJobsNameJobRunsQueryKey(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['jobRuns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs/{name}/jobRuns', params, keyArgs] as const
}

export function getJobsNameJobRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['jobRuns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['jobRuns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['jobRuns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['jobRuns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobsNameJobRunsQueryKey>
  >({
    queryKey: getJobsNameJobRunsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .jobRuns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createJobsNameJobRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['jobRuns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['jobRuns']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['jobRuns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getJobsNameJobRunsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['jobRuns']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJobsNameJobRunsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getJobsQueryKey(options?: Parameters<typeof client.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs', keyArgs] as const
}

export function getJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsQueryKey>
  >({
    queryKey: getJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecipeVersionsNameQueryKey(
  options: Parameters<(typeof client)['recipeVersions#name']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipeVersions#name', '/recipeVersions#name', keyArgs] as const
}

export function getRecipeVersionsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['recipeVersions#name']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['recipeVersions#name']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['recipeVersions#name']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['recipeVersions#name']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeVersionsNameQueryKey>
  >({
    queryKey: getRecipeVersionsNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['recipeVersions#name'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeVersionsName<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['recipeVersions#name']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['recipeVersions#name']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['recipeVersions#name']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeVersionsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['recipeVersions#name']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRecipeVersionsNameQueryOptions<TData, TError>(clientOptions), ...query }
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

export function getPostRecipesNamePublishRecipeMutationKey() {
  return ['recipes', '/recipes/{name}/publishRecipe', 'POST'] as const
}

export function getPostRecipesNamePublishRecipeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['publishRecipe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['publishRecipe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.recipes>['publishRecipe']['post']>[0]
      options?: Parameters<ReturnType<typeof client.recipes>['publishRecipe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipesNamePublishRecipeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipes(params).publishRecipe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipesNamePublishRecipe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['publishRecipe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['publishRecipe']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.recipes>['publishRecipe']['post']>[0]
            options?: Parameters<ReturnType<typeof client.recipes>['publishRecipe']['post']>[1]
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
    const mutationDefaults = getPostRecipesNamePublishRecipeMutationOptions<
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

export function getPutProjectsNameSendProjectSessionActionMutationKey() {
  return ['projects', '/projects/{name}/sendProjectSessionAction', 'PUT'] as const
}

export function getPutProjectsNameSendProjectSessionActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['sendProjectSessionAction']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['sendProjectSessionAction']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['sendProjectSessionAction']['put']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['sendProjectSessionAction']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsNameSendProjectSessionActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .sendProjectSessionAction.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsNameSendProjectSessionAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['sendProjectSessionAction']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.projects>['sendProjectSessionAction']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.projects>['sendProjectSessionAction']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['sendProjectSessionAction']['put']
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
    const mutationDefaults = getPutProjectsNameSendProjectSessionActionMutationOptions<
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

export function getPostJobsNameStartJobRunMutationKey() {
  return ['jobs', '/jobs/{name}/startJobRun', 'POST'] as const
}

export function getPostJobsNameStartJobRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['startJobRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['startJobRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobs>['startJobRun']['post']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['startJobRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsNameStartJobRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).startJobRun.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJobsNameStartJobRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['startJobRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['startJobRun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.jobs>['startJobRun']['post']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['startJobRun']['post']>[1]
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
    const mutationDefaults = getPostJobsNameStartJobRunMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutProjectsNameStartProjectSessionMutationKey() {
  return ['projects', '/projects/{name}/startProjectSession', 'PUT'] as const
}

export function getPutProjectsNameStartProjectSessionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['startProjectSession']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['startProjectSession']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['startProjectSession']['put']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['startProjectSession']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsNameStartProjectSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).startProjectSession.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsNameStartProjectSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['startProjectSession']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['startProjectSession']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['startProjectSession']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['startProjectSession']['put']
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
    const mutationDefaults = getPutProjectsNameStartProjectSessionMutationOptions<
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

export function getPostJobsNameJobRunRunIdStopJobRunMutationKey() {
  return ['jobs', '/jobs/{name}/jobRun/{runId}/stopJobRun', 'POST'] as const
}

export function getPostJobsNameJobRunRunIdStopJobRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.jobs>['jobRun']>['stopJobRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jobs>[0],
  params2: Parameters<ReturnType<typeof client.jobs>['jobRun']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.jobs>['jobRun']>['stopJobRun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.jobs>['jobRun']>['stopJobRun']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.jobs>['jobRun']>['stopJobRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsNameJobRunRunIdStopJobRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .jobs(params)
        .jobRun(params2)
        .stopJobRun.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJobsNameJobRunRunIdStopJobRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.jobs>['jobRun']>['stopJobRun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobs>[0],
  params2: () => Parameters<ReturnType<typeof client.jobs>['jobRun']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.jobs>['jobRun']>['stopJobRun']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.jobs>['jobRun']>['stopJobRun']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.jobs>['jobRun']>['stopJobRun']['post']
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
    const mutationDefaults = getPostJobsNameJobRunRunIdStopJobRunMutationOptions<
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

export function getPutProfileJobsNameMutationKey() {
  return ['profileJobs', '/profileJobs/{name}', 'PUT'] as const
}

export function getPutProfileJobsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profileJobs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.profileJobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.profileJobs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.profileJobs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.profileJobs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProfileJobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.profileJobs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProfileJobsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profileJobs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.profileJobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.profileJobs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.profileJobs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.profileJobs>['put']>[1]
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
    const mutationDefaults = getPutProfileJobsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutRecipeJobsNameMutationKey() {
  return ['recipeJobs', '/recipeJobs/{name}', 'PUT'] as const
}

export function getPutRecipeJobsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipeJobs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipeJobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipeJobs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.recipeJobs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.recipeJobs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRecipeJobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipeJobs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRecipeJobsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipeJobs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipeJobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipeJobs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.recipeJobs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.recipeJobs>['put']>[1]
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
    const mutationDefaults = getPutRecipeJobsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
