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

export function getProjectsKey() {
  return ['projects'] as const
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

export function getProjectsProjectIdDatasetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['datasets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/datasets', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdDatasetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['datasets']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdDatasetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdDatasets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['datasets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['datasets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['datasets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDatasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['datasets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdDatasetsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .datasets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdDatasetsMutationKey() {
  return ['projects', '/projects/{projectId}/datasets', 'POST'] as const
}

export function getPostProjectsProjectIdDatasetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['datasets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['datasets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['datasets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['datasets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdDatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).datasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdDatasets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['datasets']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['datasets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['datasets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['datasets']['post']>[1]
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
  const mutationDefaults = getPostProjectsProjectIdDatasetsMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectIdDatasetsDatasetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdDatasetsDatasetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDatasetsDatasetIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdDatasetsDatasetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDatasetsDatasetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDatasetsDatasetIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .datasets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutProjectsProjectIdDatasetsDatasetIdMutationKey() {
  return ['projects', '/projects/{projectId}/datasets/{datasetId}', 'PUT'] as const
}

export function getPutProjectsProjectIdDatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['datasets']>['put']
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
  const mutationDefaults = getPutProjectsProjectIdDatasetsDatasetIdMutationOptions<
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

export function getDeleteProjectsProjectIdDatasetsDatasetIdMutationKey() {
  return ['projects', '/projects/{projectId}/datasets/{datasetId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdDatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdDatasetsDatasetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['datasets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['datasets']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdDatasetsDatasetIdMutationOptions<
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

export function getPatchProjectsProjectIdDatasetsDatasetIdMutationKey() {
  return ['projects', '/projects/{projectId}/datasets/{datasetId}', 'PATCH'] as const
}

export function getPatchProjectsProjectIdDatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectIdDatasetsDatasetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['datasets']>['patch']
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
  const mutationDefaults = getPatchProjectsProjectIdDatasetsDatasetIdMutationOptions<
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

export function getProjectsProjectIdDatasetsDatasetIdModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['datasets']>['models']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/models',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdDatasetsDatasetIdModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['datasets']>['models']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDatasetsDatasetIdModelsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdDatasetsDatasetIdModels<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['models']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['models']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDatasetsDatasetIdModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['datasets']>['models']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDatasetsDatasetIdModelsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .datasets(toValue(params2))
          .models.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdDatasetsDatasetIdModelsModelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>[0]
  >,
) {
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/models/{modelId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getProjectsProjectIdDatasetsDatasetIdModelsModelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDatasetsDatasetIdModelsModelIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .models(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdDatasetsDatasetIdModelsModelId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['models']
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
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['models']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDatasetsDatasetIdModelsModelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDatasetsDatasetIdModelsModelIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .datasets(toValue(params2))
          .models(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdDatasetsDatasetIdModelsModelIdMutationKey() {
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/models/{modelId}',
    'DELETE',
  ] as const
}

export function getDeleteProjectsProjectIdDatasetsDatasetIdModelsModelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdDatasetsDatasetIdModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .models(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdDatasetsDatasetIdModelsModelId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['models']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['models']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['models']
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
  const mutationDefaults = getDeleteProjectsProjectIdDatasetsDatasetIdModelsModelIdMutationOptions<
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

export function getPatchProjectsProjectIdDatasetsDatasetIdModelsModelIdMutationKey() {
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/models/{modelId}',
    'PATCH',
  ] as const
}

export function getPatchProjectsProjectIdDatasetsDatasetIdModelsModelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdDatasetsDatasetIdModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .models(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectIdDatasetsDatasetIdModelsModelId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['models']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['models']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['models']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['models']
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
  const mutationDefaults = getPatchProjectsProjectIdDatasetsDatasetIdModelsModelIdMutationOptions<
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

export function getProjectsProjectIdDatasetsDatasetIdRoutinesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/routines',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdDatasetsDatasetIdRoutinesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDatasetsDatasetIdRoutinesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .routines.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdDatasetsDatasetIdRoutines<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDatasetsDatasetIdRoutinesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDatasetsDatasetIdRoutinesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .datasets(toValue(params2))
          .routines.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdDatasetsDatasetIdRoutinesMutationKey() {
  return ['projects', '/projects/{projectId}/datasets/{datasetId}/routines', 'POST'] as const
}

export function getPostProjectsProjectIdDatasetsDatasetIdRoutinesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdDatasetsDatasetIdRoutinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .routines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdDatasetsDatasetIdRoutines<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']['post']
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
  const mutationDefaults = getPostProjectsProjectIdDatasetsDatasetIdRoutinesMutationOptions<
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

export function getProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/routines/{routineId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .routines(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdDatasetsDatasetIdRoutinesRoutineId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']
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
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .datasets(toValue(params2))
          .routines(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdMutationKey() {
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/routines/{routineId}',
    'PUT',
  ] as const
}

export function getPutProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .routines(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdDatasetsDatasetIdRoutinesRoutineId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']
              >['put']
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
  const mutationDefaults = getPutProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdMutationOptions<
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

export function getDeleteProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdMutationKey() {
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/routines/{routineId}',
    'DELETE',
  ] as const
}

export function getDeleteProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .routines(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdDatasetsDatasetIdRoutinesRoutineId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['routines']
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
    getDeleteProjectsProjectIdDatasetsDatasetIdRoutinesRoutineIdMutationOptions<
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

export function getProjectsProjectIdDatasetsDatasetIdTablesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/tables',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdDatasetsDatasetIdTablesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDatasetsDatasetIdTablesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .tables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdDatasetsDatasetIdTables<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDatasetsDatasetIdTablesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDatasetsDatasetIdTablesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .datasets(toValue(params2))
          .tables.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdDatasetsDatasetIdTablesMutationKey() {
  return ['projects', '/projects/{projectId}/datasets/{datasetId}/tables', 'POST'] as const
}

export function getPostProjectsProjectIdDatasetsDatasetIdTablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdDatasetsDatasetIdTablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .tables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdDatasetsDatasetIdTables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']['post']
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
  const mutationDefaults = getPostProjectsProjectIdDatasetsDatasetIdTablesMutationOptions<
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

export function getProjectsProjectIdDatasetsDatasetIdTablesTableIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdDatasetsDatasetIdTablesTableIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDatasetsDatasetIdTablesTableIdQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .tables(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdDatasetsDatasetIdTablesTableId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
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
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDatasetsDatasetIdTablesTableIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDatasetsDatasetIdTablesTableIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .datasets(toValue(params2))
          .tables(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutProjectsProjectIdDatasetsDatasetIdTablesTableIdMutationKey() {
  return ['projects', '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}', 'PUT'] as const
}

export function getPutProjectsProjectIdDatasetsDatasetIdTablesTableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdDatasetsDatasetIdTablesTableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .tables(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdDatasetsDatasetIdTablesTableId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
              >['put']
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
  const mutationDefaults = getPutProjectsProjectIdDatasetsDatasetIdTablesTableIdMutationOptions<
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

export function getDeleteProjectsProjectIdDatasetsDatasetIdTablesTableIdMutationKey() {
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}',
    'DELETE',
  ] as const
}

export function getDeleteProjectsProjectIdDatasetsDatasetIdTablesTableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdDatasetsDatasetIdTablesTableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .tables(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdDatasetsDatasetIdTablesTableId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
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
  const mutationDefaults = getDeleteProjectsProjectIdDatasetsDatasetIdTablesTableIdMutationOptions<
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

export function getPatchProjectsProjectIdDatasetsDatasetIdTablesTableIdMutationKey() {
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}',
    'PATCH',
  ] as const
}

export function getPatchProjectsProjectIdDatasetsDatasetIdTablesTableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdDatasetsDatasetIdTablesTableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .tables(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectIdDatasetsDatasetIdTablesTableId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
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
  const mutationDefaults = getPatchProjectsProjectIdDatasetsDatasetIdTablesTableIdMutationOptions<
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

export function getProjectsProjectIdDatasetsDatasetIdTablesTableIdDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['data']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}/data',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdDatasetsDatasetIdTablesTableIdDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>['data']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDatasetsDatasetIdTablesTableIdDataQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .tables(toValue(params3))
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdDatasetsDatasetIdTablesTableIdData<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
        >['data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
        >['data']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
                >['data']['get']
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
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
                >['data']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDatasetsDatasetIdTablesTableIdDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
      >['data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDatasetsDatasetIdTablesTableIdDataQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .datasets(toValue(params2))
          .tables(toValue(params3))
          .data.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdDatasetsDatasetIdTablesTableIdInsertAllMutationKey() {
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}/insertAll',
    'POST',
  ] as const
}

export function getPostProjectsProjectIdDatasetsDatasetIdTablesTableIdInsertAllMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
        >['insertAll']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
          >['insertAll']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
        >['insertAll']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
        >['insertAll']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdDatasetsDatasetIdTablesTableIdInsertAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .tables(toValue(params3))
        .insertAll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdDatasetsDatasetIdTablesTableIdInsertAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
        >['insertAll']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
                >['insertAll']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
              >['insertAll']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
              >['insertAll']['post']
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
    getPostProjectsProjectIdDatasetsDatasetIdTablesTableIdInsertAllMutationOptions<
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

export function getProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPoliciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
    >['rowAccessPolicies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}/rowAccessPolicies',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
    >['rowAccessPolicies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPoliciesQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .datasets(toValue(params2))
        .tables(toValue(params3))
        .rowAccessPolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
        >['rowAccessPolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
        >['rowAccessPolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['datasets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
                >['rowAccessPolicies']['get']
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
                  ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
                >['rowAccessPolicies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPoliciesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['datasets']>['tables']
      >['rowAccessPolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPoliciesQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .datasets(toValue(params2))
          .tables(toValue(params3))
          .rowAccessPolicies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdJobsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/jobs', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdJobsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['jobs']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdJobsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['jobs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdJobsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .jobs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdJobsMutationKey() {
  return ['projects', '/projects/{projectId}/jobs', 'POST'] as const
}

export function getPostProjectsProjectIdJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['jobs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['jobs']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['jobs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['jobs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['jobs']['post']>[1]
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
  const mutationDefaults = getPostProjectsProjectIdJobsMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectIdJobsJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['jobs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/jobs/{jobId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdJobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['jobs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['jobs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdJobsJobIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .jobs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['jobs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['jobs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['jobs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdJobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdJobsJobIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .jobs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdJobsJobIdCancelMutationKey() {
  return ['projects', '/projects/{projectId}/jobs/{jobId}/cancel', 'POST'] as const
}

export function getPostProjectsProjectIdJobsJobIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['jobs']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['jobs']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['jobs']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['jobs']>['cancel']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['jobs']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdJobsJobIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .jobs(toValue(params2))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdJobsJobIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['jobs']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['jobs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['jobs']>['cancel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['jobs']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['jobs']>['cancel']['post']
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
  const mutationDefaults = getPostProjectsProjectIdJobsJobIdCancelMutationOptions<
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

export function getDeleteProjectsProjectIdJobsJobIdDeleteMutationKey() {
  return ['projects', '/projects/{projectId}/jobs/{jobId}/delete', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdJobsJobIdDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['jobs']>['delete']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['jobs']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['jobs']>['delete']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['jobs']>['delete']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['jobs']>['delete']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdJobsJobIdDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .jobs(toValue(params2))
        .delete.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdJobsJobIdDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['jobs']>['delete']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['jobs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['jobs']>['delete']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['jobs']>['delete']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['jobs']>['delete']['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdJobsJobIdDeleteMutationOptions<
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

export function getPostProjectsProjectIdQueriesMutationKey() {
  return ['projects', '/projects/{projectId}/queries', 'POST'] as const
}

export function getPostProjectsProjectIdQueriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['queries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['queries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['queries']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['queries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).queries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdQueries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['queries']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['queries']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['queries']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['queries']['post']>[1]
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
  const mutationDefaults = getPostProjectsProjectIdQueriesMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectIdQueriesJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['queries']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['queries']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/queries/{jobId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdQueriesJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['queries']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['queries']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdQueriesJobIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .queries(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdQueriesJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['queries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['queries']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['queries']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['queries']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['queries']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdQueriesJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['queries']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdQueriesJobIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .queries(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdServiceAccountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{projectId}/serviceAccount', toValue(params)] as const
}

export function getProjectsProjectIdServiceAccountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdServiceAccountQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .serviceAccount.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdServiceAccount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdServiceAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdServiceAccountQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .serviceAccount.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
