import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function get_20201120Key() {
  return ['2020-11-20'] as const
}

export function getPost20201120ProjectsProjectNameDatasetsMutationKey() {
  return ['2020-11-20', '/2020-11-20/projects/{projectName}/datasets', 'POST'] as const
}

export function getPost20201120ProjectsProjectNameDatasetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-11-20']['projects']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20201120ProjectsProjectNameDatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .datasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20201120ProjectsProjectNameDatasets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']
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
    const mutationDefaults = getPost20201120ProjectsProjectNameDatasetsMutationOptions<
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

export function get20201120ProjectsProjectNameModelsQueryKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-11-20', '/2020-11-20/projects/{projectName}/models', params, keyArgs] as const
}

export function get20201120ProjectsProjectNameModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20201120ProjectsProjectNameModelsQueryKey>
  >({
    queryKey: get20201120ProjectsProjectNameModelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20201120ProjectsProjectNameModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20201120ProjectsProjectNameModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20201120ProjectsProjectNameModelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPost20201120ProjectsProjectNameModelsMutationKey() {
  return ['2020-11-20', '/2020-11-20/projects/{projectName}/models', 'POST'] as const
}

export function getPost20201120ProjectsProjectNameModelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-11-20']['projects']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20201120ProjectsProjectNameModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-11-20'].projects(params).models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20201120ProjectsProjectNameModels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']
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
    const mutationDefaults = getPost20201120ProjectsProjectNameModelsMutationOptions<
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

export function get20201120ProjectsQueryKey(
  options?: Parameters<(typeof client)['2020-11-20']['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-11-20', '/2020-11-20/projects', keyArgs] as const
}

export function get20201120ProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2020-11-20']['projects']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20201120ProjectsQueryKey>
  >({
    queryKey: get20201120ProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-11-20'].projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create20201120Projects<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20201120ProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-11-20']['projects']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get20201120ProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPost20201120ProjectsMutationKey() {
  return ['2020-11-20', '/2020-11-20/projects', 'POST'] as const
}

export function getPost20201120ProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-11-20']['projects']['post']>[0]
      options?: Parameters<(typeof client)['2020-11-20']['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20201120ProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-11-20'].projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20201120Projects<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-11-20']['projects']['post']>[0]
            options?: Parameters<(typeof client)['2020-11-20']['projects']['post']>[1]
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
    const mutationDefaults = getPost20201120ProjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get20201120ProjectsProjectNameDatasetsDatasetTypeQueryKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
) {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/datasets/{datasetType}',
    params,
    params2,
  ] as const
}

export function get20201120ProjectsProjectNameDatasetsDatasetTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20201120ProjectsProjectNameDatasetsDatasetTypeQueryKey>
  >({
    queryKey: get20201120ProjectsProjectNameDatasetsDatasetTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .datasets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20201120ProjectsProjectNameDatasetsDatasetType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20201120ProjectsProjectNameDatasetsDatasetTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20201120ProjectsProjectNameDatasetsDatasetTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDelete20201120ProjectsProjectNameDatasetsDatasetTypeMutationKey() {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/datasets/{datasetType}',
    'DELETE',
  ] as const
}

export function getDelete20201120ProjectsProjectNameDatasetsDatasetTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20201120ProjectsProjectNameDatasetsDatasetTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .datasets(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete20201120ProjectsProjectNameDatasetsDatasetType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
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
    const mutationDefaults = getDelete20201120ProjectsProjectNameDatasetsDatasetTypeMutationOptions<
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

export function get20201120ProjectsProjectNameModelsModelVersionQueryKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
) {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/models/{modelVersion}',
    params,
    params2,
  ] as const
}

export function get20201120ProjectsProjectNameModelsModelVersionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20201120ProjectsProjectNameModelsModelVersionQueryKey>
  >({
    queryKey: get20201120ProjectsProjectNameModelsModelVersionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .models(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20201120ProjectsProjectNameModelsModelVersion<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20201120ProjectsProjectNameModelsModelVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20201120ProjectsProjectNameModelsModelVersionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDelete20201120ProjectsProjectNameModelsModelVersionMutationKey() {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/models/{modelVersion}',
    'DELETE',
  ] as const
}

export function getDelete20201120ProjectsProjectNameModelsModelVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20201120ProjectsProjectNameModelsModelVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .models(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete20201120ProjectsProjectNameModelsModelVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-11-20']['projects']>['models']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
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
    const mutationDefaults = getDelete20201120ProjectsProjectNameModelsModelVersionMutationOptions<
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

export function get20201120ProjectsProjectNameQueryKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
) {
  return ['2020-11-20', '/2020-11-20/projects/{projectName}', params] as const
}

export function get20201120ProjectsProjectNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20201120ProjectsProjectNameQueryKey>
  >({
    queryKey: get20201120ProjectsProjectNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20201120ProjectsProjectName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20201120ProjectsProjectNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20201120ProjectsProjectNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDelete20201120ProjectsProjectNameMutationKey() {
  return ['2020-11-20', '/2020-11-20/projects/{projectName}', 'DELETE'] as const
}

export function getDelete20201120ProjectsProjectNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-11-20']['projects']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20201120ProjectsProjectNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-11-20'].projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete20201120ProjectsProjectName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>[1]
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
    const mutationDefaults = getDelete20201120ProjectsProjectNameMutationOptions<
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

export function get20201120ProjectsProjectNameModelpackagingjobsJobNameQueryKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
  >[0],
) {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/modelpackagingjobs/{jobName}',
    params,
    params2,
  ] as const
}

export function get20201120ProjectsProjectNameModelpackagingjobsJobNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20201120ProjectsProjectNameModelpackagingjobsJobNameQueryKey>
  >({
    queryKey: get20201120ProjectsProjectNameModelpackagingjobsJobNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .modelpackagingjobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20201120ProjectsProjectNameModelpackagingjobsJobName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20201120ProjectsProjectNameModelpackagingjobsJobNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20201120ProjectsProjectNameModelpackagingjobsJobNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPost20201120ProjectsProjectNameModelsModelVersionDetectContentTypeMutationKey() {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/models/{modelVersion}/detect#Content-Type',
    'POST',
  ] as const
}

export function getPost20201120ProjectsProjectNameModelsModelVersionDetectContentTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['models']
        >['detect#Content-Type']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['detect#Content-Type']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['models']
        >['detect#Content-Type']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['models']
        >['detect#Content-Type']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20201120ProjectsProjectNameModelsModelVersionDetectContentTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .models(params2)
        ['detect#Content-Type'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20201120ProjectsProjectNameModelsModelVersionDetectContentType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['models']
        >['detect#Content-Type']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-11-20']['projects']>['models']
                >['detect#Content-Type']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['models']
              >['detect#Content-Type']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['models']
              >['detect#Content-Type']['post']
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
      getPost20201120ProjectsProjectNameModelsModelVersionDetectContentTypeMutationOptions<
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

export function get20201120ProjectsProjectNameDatasetsDatasetTypeEntriesQueryKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['entries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/datasets/{datasetType}/entries',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20201120ProjectsProjectNameDatasetsDatasetTypeEntriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
        >['entries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
        >['entries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['entries']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
          >['entries']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20201120ProjectsProjectNameDatasetsDatasetTypeEntriesQueryKey>
  >({
    queryKey: get20201120ProjectsProjectNameDatasetsDatasetTypeEntriesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .datasets(params2)
        .entries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20201120ProjectsProjectNameDatasetsDatasetTypeEntries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
        >['entries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
        >['entries']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
                >['entries']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20201120ProjectsProjectNameDatasetsDatasetTypeEntriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
      >['entries']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20201120ProjectsProjectNameDatasetsDatasetTypeEntriesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatch20201120ProjectsProjectNameDatasetsDatasetTypeEntriesMutationKey() {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/datasets/{datasetType}/entries',
    'PATCH',
  ] as const
}

export function getPatch20201120ProjectsProjectNameDatasetsDatasetTypeEntriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
        >['entries']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
          >['entries']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
        >['entries']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
        >['entries']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatch20201120ProjectsProjectNameDatasetsDatasetTypeEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .datasets(params2)
        .entries.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatch20201120ProjectsProjectNameDatasetsDatasetTypeEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
        >['entries']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
                >['entries']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
              >['entries']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
              >['entries']['patch']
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
      getPatch20201120ProjectsProjectNameDatasetsDatasetTypeEntriesMutationOptions<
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

export function get20201120ProjectsProjectNameModelpackagingjobsQueryKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/modelpackagingjobs',
    params,
    keyArgs,
  ] as const
}

export function get20201120ProjectsProjectNameModelpackagingjobsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20201120ProjectsProjectNameModelpackagingjobsQueryKey>
  >({
    queryKey: get20201120ProjectsProjectNameModelpackagingjobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .modelpackagingjobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20201120ProjectsProjectNameModelpackagingjobs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20201120ProjectsProjectNameModelpackagingjobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20201120ProjectsProjectNameModelpackagingjobsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPost20201120ProjectsProjectNameModelpackagingjobsMutationKey() {
  return ['2020-11-20', '/2020-11-20/projects/{projectName}/modelpackagingjobs', 'POST'] as const
}

export function getPost20201120ProjectsProjectNameModelpackagingjobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-11-20']['projects']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20201120ProjectsProjectNameModelpackagingjobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .modelpackagingjobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20201120ProjectsProjectNameModelpackagingjobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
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
    const mutationDefaults = getPost20201120ProjectsProjectNameModelpackagingjobsMutationOptions<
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

export function get20201120TagsResourceArnQueryKey(
  params: Parameters<(typeof client)['2020-11-20']['tags']>[0],
) {
  return ['2020-11-20', '/2020-11-20/tags/{resourceArn}', params] as const
}

export function get20201120TagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['tags']>[0],
  options?: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20201120TagsResourceArnQueryKey>
  >({
    queryKey: get20201120TagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-11-20']
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20201120TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['tags']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20201120TagsResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20201120TagsResourceArnQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPost20201120TagsResourceArnMutationKey() {
  return ['2020-11-20', '/2020-11-20/tags/{resourceArn}', 'POST'] as const
}

export function getPost20201120TagsResourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-11-20']['tags']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20201120TagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-11-20'].tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20201120TagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>[1]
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
    const mutationDefaults = getPost20201120TagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost20201120ProjectsProjectNameModelsModelVersionStartMutationKey() {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/models/{modelVersion}/start',
    'POST',
  ] as const
}

export function getPost20201120ProjectsProjectNameModelsModelVersionStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['start']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['start']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['start']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['start']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20201120ProjectsProjectNameModelsModelVersionStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .models(params2)
        .start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20201120ProjectsProjectNameModelsModelVersionStart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['start']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-11-20']['projects']>['models']
                >['start']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['models']
              >['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['models']
              >['start']['post']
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
      getPost20201120ProjectsProjectNameModelsModelVersionStartMutationOptions<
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

export function getPost20201120ProjectsProjectNameModelsModelVersionStopMutationKey() {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/models/{modelVersion}/stop',
    'POST',
  ] as const
}

export function getPost20201120ProjectsProjectNameModelsModelVersionStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['stop']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20201120ProjectsProjectNameModelsModelVersionStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-11-20']
        .projects(params)
        .models(params2)
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20201120ProjectsProjectNameModelsModelVersionStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-11-20']['projects']>['models']
                >['stop']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['models']
              >['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['models']
              >['stop']['post']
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
      getPost20201120ProjectsProjectNameModelsModelVersionStopMutationOptions<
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
