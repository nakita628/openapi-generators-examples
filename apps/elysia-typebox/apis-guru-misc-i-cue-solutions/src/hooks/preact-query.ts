import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getAdministrationKey() {
  return ['administration'] as const
}

export function getForecastKey() {
  return ['forecast'] as const
}

export function getHyperparameterKey() {
  return ['hyperparameter'] as const
}

export function getInventoryKey() {
  return ['inventory'] as const
}

export function getLifecycleKey() {
  return ['lifecycle'] as const
}

export function getOutlierKey() {
  return ['outlier'] as const
}

export function getPortfolioKey() {
  return ['portfolio'] as const
}

export function getPricingKey() {
  return ['pricing'] as const
}

export function getReportKey() {
  return ['report'] as const
}

export function getAdministrationEntityQueryKey() {
  return ['administration', '/administration/entity'] as const
}

export function getAdministrationEntityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.administration.entity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.administration.entity.get>>['error'], null>,
>(options?: Parameters<typeof client.administration.entity.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.administration.entity.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdministrationEntityQueryKey>
  >({
    queryKey: getAdministrationEntityQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.administration.entity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdministrationEntity<
  TData = Extract<
    Awaited<ReturnType<typeof client.administration.entity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.administration.entity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.administration.entity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdministrationEntityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.administration.entity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdministrationEntityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdministrationEntity<
  TData = Extract<
    Awaited<ReturnType<typeof client.administration.entity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.administration.entity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.administration.entity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdministrationEntityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.administration.entity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdministrationEntityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAdministrationEntityMutationKey() {
  return ['administration', '/administration/entity', 'PUT'] as const
}

export function getPutAdministrationEntityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.entity.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.administration.entity.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.administration.entity.put>[0]
      options?: Parameters<typeof client.administration.entity.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdministrationEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administration.entity.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdministrationEntity<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.entity.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.administration.entity.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.administration.entity.put>[0]
          options?: Parameters<typeof client.administration.entity.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdministrationEntityMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdministrationEntityMutationKey() {
  return ['administration', '/administration/entity', 'POST'] as const
}

export function getPostAdministrationEntityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.entity.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.administration.entity.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.administration.entity.post>[0]
      options?: Parameters<typeof client.administration.entity.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdministrationEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administration.entity.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdministrationEntity<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.entity.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.administration.entity.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.administration.entity.post>[0]
          options?: Parameters<typeof client.administration.entity.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdministrationEntityMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdministrationEntityIdMutationKey() {
  return ['administration', '/administration/entity/{id}', 'DELETE'] as const
}

export function getDeleteAdministrationEntityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.entity>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.administration.entity>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.administration.entity>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.administration.entity>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.administration.entity>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdministrationEntityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administration.entity(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdministrationEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.entity>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.administration.entity>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.administration.entity>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.administration.entity>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.administration.entity>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdministrationEntityIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAdministrationFileToJsonMutationKey() {
  return ['administration', '/administration/file-to-json', 'POST'] as const
}

export function getPostAdministrationFileToJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.administration)['file-to-json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.administration)['file-to-json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.administration)['file-to-json']['post']>[0]
      options?: Parameters<(typeof client.administration)['file-to-json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdministrationFileToJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administration['file-to-json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdministrationFileToJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.administration)['file-to-json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.administration)['file-to-json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.administration)['file-to-json']['post']>[0]
          options?: Parameters<(typeof client.administration)['file-to-json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdministrationFileToJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdministrationModelQueryKey() {
  return ['administration', '/administration/model'] as const
}

export function getAdministrationModelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.administration.model.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.administration.model.get>>['error'], null>,
>(options?: Parameters<typeof client.administration.model.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.administration.model.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdministrationModelQueryKey>
  >({
    queryKey: getAdministrationModelQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.administration.model.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdministrationModel<
  TData = Extract<
    Awaited<ReturnType<typeof client.administration.model.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.administration.model.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.administration.model.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdministrationModelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.administration.model.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdministrationModelQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdministrationModel<
  TData = Extract<
    Awaited<ReturnType<typeof client.administration.model.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.administration.model.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.administration.model.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdministrationModelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.administration.model.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdministrationModelQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdministrationModelMutationKey() {
  return ['administration', '/administration/model', 'POST'] as const
}

export function getPostAdministrationModelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.model.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.administration.model.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.administration.model.post>[0]
      options?: Parameters<typeof client.administration.model.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdministrationModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administration.model.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdministrationModel<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.model.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.administration.model.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.administration.model.post>[0]
          options?: Parameters<typeof client.administration.model.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdministrationModelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdministrationModelEntityIdQueryKey(
  params: Parameters<typeof client.administration.model>[0],
) {
  return ['administration', '/administration/model/{entityId}', params] as const
}

export function getAdministrationModelEntityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.administration.model>[0],
  options?: Parameters<ReturnType<typeof client.administration.model>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdministrationModelEntityIdQueryKey>
  >({
    queryKey: getAdministrationModelEntityIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.administration
        .model(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdministrationModelEntityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.administration.model>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdministrationModelEntityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.administration.model>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdministrationModelEntityIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdministrationModelEntityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.administration.model>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdministrationModelEntityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.administration.model>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdministrationModelEntityIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdministrationModelEntityIdMutationKey() {
  return ['administration', '/administration/model/{entityId}', 'POST'] as const
}

export function getPostAdministrationModelEntityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.model>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.administration.model>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.administration.model>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.administration.model>['post']>[0]
      options?: Parameters<ReturnType<typeof client.administration.model>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdministrationModelEntityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administration.model(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdministrationModelEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.model>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.administration.model>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.administration.model>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.administration.model>['post']>[0]
          options?: Parameters<ReturnType<typeof client.administration.model>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdministrationModelEntityIdMutationOptions<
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

export function getPostAdministrationPlanningLevelLockMutationKey() {
  return ['administration', '/administration/planning-level/lock', 'POST'] as const
}

export function getPostAdministrationPlanningLevelLockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.administration)['planning-level']['lock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.administration)['planning-level']['lock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.administration)['planning-level']['lock']['post']>[0]
      options?: Parameters<(typeof client.administration)['planning-level']['lock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdministrationPlanningLevelLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administration['planning-level'].lock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdministrationPlanningLevelLock<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.administration)['planning-level']['lock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.administration)['planning-level']['lock']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.administration)['planning-level']['lock']['post']>[0]
          options?: Parameters<(typeof client.administration)['planning-level']['lock']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdministrationPlanningLevelLockMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdministrationPlanningLevelEntityIdIdMutationKey() {
  return ['administration', '/administration/planning-level/{entityId}/{id}', 'DELETE'] as const
}

export function getDeleteAdministrationPlanningLevelEntityIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.administration)['planning-level']>[0],
  params2: Parameters<ReturnType<(typeof client.administration)['planning-level']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdministrationPlanningLevelEntityIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administration['planning-level'](params)(params2).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdministrationPlanningLevelEntityIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.administration)['planning-level']>[0],
  params2: Parameters<ReturnType<(typeof client.administration)['planning-level']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdministrationPlanningLevelEntityIdIdMutationOptions<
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

export function getPostAdministrationTokenMutationKey() {
  return ['administration', '/administration/token', 'POST'] as const
}

export function getPostAdministrationTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.administration.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.administration.token.post>[0]
      options?: Parameters<typeof client.administration.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdministrationTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administration.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdministrationToken<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.administration.token.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.administration.token.post>[0]
          options?: Parameters<typeof client.administration.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdministrationTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAdministrationUserMutationKey() {
  return ['administration', '/administration/user', 'PUT'] as const
}

export function getPutAdministrationUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.administration.user.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.administration.user.put>[0]
      options?: Parameters<typeof client.administration.user.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdministrationUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administration.user.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdministrationUser<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.administration.user.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.administration.user.put>[0]
          options?: Parameters<typeof client.administration.user.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdministrationUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdministrationUserMutationKey() {
  return ['administration', '/administration/user', 'POST'] as const
}

export function getPostAdministrationUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.administration.user.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.administration.user.post>[0]
      options?: Parameters<typeof client.administration.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdministrationUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administration.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdministrationUser<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.administration.user.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.administration.user.post>[0]
          options?: Parameters<typeof client.administration.user.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdministrationUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAdministrationUserLockMutationKey() {
  return ['administration', '/administration/user/lock', 'PUT'] as const
}

export function getPutAdministrationUserLockMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.user.lock.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.administration.user.lock.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.administration.user.lock.put>[0]
      options?: Parameters<typeof client.administration.user.lock.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdministrationUserLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administration.user.lock.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdministrationUserLock<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.user.lock.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.administration.user.lock.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.administration.user.lock.put>[0]
          options?: Parameters<typeof client.administration.user.lock.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdministrationUserLockMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdministrationUserEntityIdQueryKey(
  params: Parameters<typeof client.administration.user>[0],
) {
  return ['administration', '/administration/user/{entityId}', params] as const
}

export function getAdministrationUserEntityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.administration.user>[0],
  options?: Parameters<ReturnType<typeof client.administration.user>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdministrationUserEntityIdQueryKey>
  >({
    queryKey: getAdministrationUserEntityIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.administration
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdministrationUserEntityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.administration.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdministrationUserEntityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.administration.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdministrationUserEntityIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdministrationUserEntityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.administration.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdministrationUserEntityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.administration.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdministrationUserEntityIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdministrationUserEntityIdIdMutationKey() {
  return ['administration', '/administration/user/{entityId}/{id}', 'DELETE'] as const
}

export function getDeleteAdministrationUserEntityIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.administration.user>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.administration.user>[0],
  params2: Parameters<ReturnType<typeof client.administration.user>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.administration.user>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.administration.user>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.administration.user>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdministrationUserEntityIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administration
        .user(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdministrationUserEntityIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.administration.user>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.administration.user>[0],
  params2: Parameters<ReturnType<typeof client.administration.user>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.administration.user>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.administration.user>>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.administration.user>>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdministrationUserEntityIdIdMutationOptions<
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

export function getPostForecastMutationKey() {
  return ['forecast', '/forecast', 'POST'] as const
}

export function getPostForecastMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.forecast.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.forecast.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.forecast.post>[0]
      options?: Parameters<typeof client.forecast.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forecast.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostForecast<
  TError = Exclude<Awaited<ReturnType<typeof client.forecast.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.forecast.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.forecast.post>[0]
          options?: Parameters<typeof client.forecast.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostForecastMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostForecastAIMutationKey() {
  return ['forecast', '/forecast/AI', 'POST'] as const
}

export function getPostForecastAIMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.forecast.AI.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.forecast.AI.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.forecast.AI.post>[0]
      options?: Parameters<typeof client.forecast.AI.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForecastAIMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forecast.AI.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostForecastAI<
  TError = Exclude<Awaited<ReturnType<typeof client.forecast.AI.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.forecast.AI.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.forecast.AI.post>[0]
          options?: Parameters<typeof client.forecast.AI.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostForecastAIMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostForecastAIHistoryAndForecastMutationKey() {
  return ['forecast', '/forecast/AI/history-and-forecast', 'POST'] as const
}

export function getPostForecastAIHistoryAndForecastMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast.AI)['history-and-forecast']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.forecast.AI)['history-and-forecast']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.forecast.AI)['history-and-forecast']['post']>[0]
      options?: Parameters<(typeof client.forecast.AI)['history-and-forecast']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForecastAIHistoryAndForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forecast.AI['history-and-forecast'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostForecastAIHistoryAndForecast<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast.AI)['history-and-forecast']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.forecast.AI)['history-and-forecast']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.forecast.AI)['history-and-forecast']['post']>[0]
          options?: Parameters<(typeof client.forecast.AI)['history-and-forecast']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostForecastAIHistoryAndForecastMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostForecastFileToForecastMutationKey() {
  return ['forecast', '/forecast/file-to-forecast', 'POST'] as const
}

export function getPostForecastFileToForecastMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['file-to-forecast']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.forecast)['file-to-forecast']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.forecast)['file-to-forecast']['post']>[0]
      options?: Parameters<(typeof client.forecast)['file-to-forecast']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForecastFileToForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forecast['file-to-forecast'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostForecastFileToForecast<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['file-to-forecast']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.forecast)['file-to-forecast']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.forecast)['file-to-forecast']['post']>[0]
          options?: Parameters<(typeof client.forecast)['file-to-forecast']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostForecastFileToForecastMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostForecastForecastBottomUpMutationKey() {
  return ['forecast', '/forecast/forecast-bottom-up', 'POST'] as const
}

export function getPostForecastForecastBottomUpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['forecast-bottom-up']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.forecast)['forecast-bottom-up']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.forecast)['forecast-bottom-up']['post']>[0]
      options?: Parameters<(typeof client.forecast)['forecast-bottom-up']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForecastForecastBottomUpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forecast['forecast-bottom-up'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostForecastForecastBottomUp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['forecast-bottom-up']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.forecast)['forecast-bottom-up']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.forecast)['forecast-bottom-up']['post']>[0]
          options?: Parameters<(typeof client.forecast)['forecast-bottom-up']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostForecastForecastBottomUpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostForecastForecastTopDownMutationKey() {
  return ['forecast', '/forecast/forecast-top-down', 'POST'] as const
}

export function getPostForecastForecastTopDownMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['forecast-top-down']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.forecast)['forecast-top-down']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.forecast)['forecast-top-down']['post']>[0]
      options?: Parameters<(typeof client.forecast)['forecast-top-down']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForecastForecastTopDownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forecast['forecast-top-down'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostForecastForecastTopDown<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['forecast-top-down']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.forecast)['forecast-top-down']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.forecast)['forecast-top-down']['post']>[0]
          options?: Parameters<(typeof client.forecast)['forecast-top-down']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostForecastForecastTopDownMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostForecastFullDetailMutationKey() {
  return ['forecast', '/forecast/full-detail', 'POST'] as const
}

export function getPostForecastFullDetailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['full-detail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.forecast)['full-detail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.forecast)['full-detail']['post']>[0]
      options?: Parameters<(typeof client.forecast)['full-detail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForecastFullDetailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forecast['full-detail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostForecastFullDetail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['full-detail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.forecast)['full-detail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.forecast)['full-detail']['post']>[0]
          options?: Parameters<(typeof client.forecast)['full-detail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostForecastFullDetailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostForecastHistoryAndForecastMutationKey() {
  return ['forecast', '/forecast/history-and-forecast', 'POST'] as const
}

export function getPostForecastHistoryAndForecastMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['history-and-forecast']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.forecast)['history-and-forecast']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.forecast)['history-and-forecast']['post']>[0]
      options?: Parameters<(typeof client.forecast)['history-and-forecast']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForecastHistoryAndForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forecast['history-and-forecast'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostForecastHistoryAndForecast<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['history-and-forecast']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.forecast)['history-and-forecast']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.forecast)['history-and-forecast']['post']>[0]
          options?: Parameters<(typeof client.forecast)['history-and-forecast']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostForecastHistoryAndForecastMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostForecastOptimalParameterMutationKey() {
  return ['forecast', '/forecast/optimal-parameter', 'POST'] as const
}

export function getPostForecastOptimalParameterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['optimal-parameter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.forecast)['optimal-parameter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.forecast)['optimal-parameter']['post']>[0]
      options?: Parameters<(typeof client.forecast)['optimal-parameter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForecastOptimalParameterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forecast['optimal-parameter'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostForecastOptimalParameter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['optimal-parameter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.forecast)['optimal-parameter']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.forecast)['optimal-parameter']['post']>[0]
          options?: Parameters<(typeof client.forecast)['optimal-parameter']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostForecastOptimalParameterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostForecastRerunMutationKey() {
  return ['forecast', '/forecast/rerun', 'POST'] as const
}

export function getPostForecastRerunMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.forecast.rerun.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.forecast.rerun.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.forecast.rerun.post>[0]
      options?: Parameters<typeof client.forecast.rerun.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForecastRerunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forecast.rerun.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostForecastRerun<
  TError = Exclude<Awaited<ReturnType<typeof client.forecast.rerun.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.forecast.rerun.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.forecast.rerun.post>[0]
          options?: Parameters<typeof client.forecast.rerun.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostForecastRerunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getForecastResultJobIdQueryKey(
  params: Parameters<typeof client.forecast.result>[0],
) {
  return ['forecast', '/forecast/result/{jobId}', params] as const
}

export function getForecastResultJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forecast.result>[0],
  options?: Parameters<ReturnType<typeof client.forecast.result>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getForecastResultJobIdQueryKey>
  >({
    queryKey: getForecastResultJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.forecast
        .result(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useForecastResultJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forecast.result>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForecastResultJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.forecast.result>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getForecastResultJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseForecastResultJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forecast.result>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForecastResultJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.forecast.result>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getForecastResultJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getForecastStatusJobIdQueryKey(
  params: Parameters<typeof client.forecast.status>[0],
) {
  return ['forecast', '/forecast/status/{jobId}', params] as const
}

export function getForecastStatusJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forecast.status>[0],
  options?: Parameters<ReturnType<typeof client.forecast.status>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getForecastStatusJobIdQueryKey>
  >({
    queryKey: getForecastStatusJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.forecast
        .status(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useForecastStatusJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forecast.status>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForecastStatusJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.forecast.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getForecastStatusJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseForecastStatusJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forecast.status>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForecastStatusJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.forecast.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getForecastStatusJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHyperparameterQueryKey() {
  return ['hyperparameter', '/hyperparameter'] as const
}

export function getHyperparameterQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hyperparameter.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hyperparameter.get>>['error'], null>,
>(options?: Parameters<typeof client.hyperparameter.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hyperparameter.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHyperparameterQueryKey>
  >({
    queryKey: getHyperparameterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hyperparameter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHyperparameter<
  TData = Extract<Awaited<ReturnType<typeof client.hyperparameter.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hyperparameter.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hyperparameter.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHyperparameterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hyperparameter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHyperparameterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHyperparameter<
  TData = Extract<Awaited<ReturnType<typeof client.hyperparameter.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hyperparameter.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hyperparameter.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHyperparameterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hyperparameter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHyperparameterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostHyperparameterMutationKey() {
  return ['hyperparameter', '/hyperparameter', 'POST'] as const
}

export function getPostHyperparameterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hyperparameter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hyperparameter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hyperparameter.post>[0]
      options?: Parameters<typeof client.hyperparameter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHyperparameterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hyperparameter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHyperparameter<
  TError = Exclude<Awaited<ReturnType<typeof client.hyperparameter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.hyperparameter.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.hyperparameter.post>[0]
          options?: Parameters<typeof client.hyperparameter.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHyperparameterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoryAmazonIpiMutationKey() {
  return ['inventory', '/inventory/amazon-ipi', 'POST'] as const
}

export function getPostInventoryAmazonIpiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['amazon-ipi']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['amazon-ipi']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.inventory)['amazon-ipi']['post']>[0]
      options?: Parameters<(typeof client.inventory)['amazon-ipi']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoryAmazonIpiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory['amazon-ipi'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoryAmazonIpi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['amazon-ipi']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.inventory)['amazon-ipi']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.inventory)['amazon-ipi']['post']>[0]
          options?: Parameters<(typeof client.inventory)['amazon-ipi']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoryAmazonIpiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoryCaryyingCostMutationKey() {
  return ['inventory', '/inventory/caryying-cost', 'POST'] as const
}

export function getPostInventoryCaryyingCostMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['caryying-cost']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['caryying-cost']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.inventory)['caryying-cost']['post']>[0]
      options?: Parameters<(typeof client.inventory)['caryying-cost']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoryCaryyingCostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory['caryying-cost'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoryCaryyingCost<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['caryying-cost']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.inventory)['caryying-cost']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.inventory)['caryying-cost']['post']>[0]
          options?: Parameters<(typeof client.inventory)['caryying-cost']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoryCaryyingCostMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoryEoqMutationKey() {
  return ['inventory', '/inventory/eoq', 'POST'] as const
}

export function getPostInventoryEoqMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.eoq.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inventory.eoq.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.inventory.eoq.post>[0]
      options?: Parameters<typeof client.inventory.eoq.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoryEoqMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory.eoq.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoryEoq<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.eoq.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.inventory.eoq.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.inventory.eoq.post>[0]
          options?: Parameters<typeof client.inventory.eoq.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoryEoqMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoryFillRateMutationKey() {
  return ['inventory', '/inventory/fill-rate', 'POST'] as const
}

export function getPostInventoryFillRateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['fill-rate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['fill-rate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.inventory)['fill-rate']['post']>[0]
      options?: Parameters<(typeof client.inventory)['fill-rate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoryFillRateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory['fill-rate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoryFillRate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['fill-rate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.inventory)['fill-rate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.inventory)['fill-rate']['post']>[0]
          options?: Parameters<(typeof client.inventory)['fill-rate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoryFillRateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoryFinancialImapctForecastAccuracyMutationKey() {
  return ['inventory', '/inventory/financial-imapct-forecast-accuracy', 'POST'] as const
}

export function getPostInventoryFinancialImapctForecastAccuracyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.inventory)['financial-imapct-forecast-accuracy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['financial-imapct-forecast-accuracy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.inventory)['financial-imapct-forecast-accuracy']['post']>[0]
      options?: Parameters<
        (typeof client.inventory)['financial-imapct-forecast-accuracy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoryFinancialImapctForecastAccuracyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory['financial-imapct-forecast-accuracy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoryFinancialImapctForecastAccuracy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.inventory)['financial-imapct-forecast-accuracy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.inventory)['financial-imapct-forecast-accuracy']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.inventory)['financial-imapct-forecast-accuracy']['post']
          >[0]
          options?: Parameters<
            (typeof client.inventory)['financial-imapct-forecast-accuracy']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoryFinancialImapctForecastAccuracyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoryInventoryTurnoverMutationKey() {
  return ['inventory', '/inventory/inventory-turnover', 'POST'] as const
}

export function getPostInventoryInventoryTurnoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['inventory-turnover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['inventory-turnover']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.inventory)['inventory-turnover']['post']>[0]
      options?: Parameters<(typeof client.inventory)['inventory-turnover']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoryInventoryTurnoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory['inventory-turnover'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoryInventoryTurnover<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['inventory-turnover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.inventory)['inventory-turnover']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.inventory)['inventory-turnover']['post']>[0]
          options?: Parameters<(typeof client.inventory)['inventory-turnover']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoryInventoryTurnoverMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoryLtdMutationKey() {
  return ['inventory', '/inventory/ltd', 'POST'] as const
}

export function getPostInventoryLtdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.ltd.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inventory.ltd.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.inventory.ltd.post>[0]
      options?: Parameters<typeof client.inventory.ltd.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoryLtdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory.ltd.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoryLtd<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.ltd.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.inventory.ltd.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.inventory.ltd.post>[0]
          options?: Parameters<typeof client.inventory.ltd.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoryLtdMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoryMoqMutationKey() {
  return ['inventory', '/inventory/moq', 'POST'] as const
}

export function getPostInventoryMoqMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.moq.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inventory.moq.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.inventory.moq.post>[0]
      options?: Parameters<typeof client.inventory.moq.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoryMoqMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory.moq.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoryMoq<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.moq.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.inventory.moq.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.inventory.moq.post>[0]
          options?: Parameters<typeof client.inventory.moq.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoryMoqMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoryOptimalServiceLevelMutationKey() {
  return ['inventory', '/inventory/optimal-service-level', 'POST'] as const
}

export function getPostInventoryOptimalServiceLevelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['optimal-service-level']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['optimal-service-level']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.inventory)['optimal-service-level']['post']>[0]
      options?: Parameters<(typeof client.inventory)['optimal-service-level']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoryOptimalServiceLevelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory['optimal-service-level'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoryOptimalServiceLevel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['optimal-service-level']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.inventory)['optimal-service-level']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.inventory)['optimal-service-level']['post']>[0]
          options?: Parameters<(typeof client.inventory)['optimal-service-level']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoryOptimalServiceLevelMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoryReorderPointMutationKey() {
  return ['inventory', '/inventory/reorder-point', 'POST'] as const
}

export function getPostInventoryReorderPointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['reorder-point']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['reorder-point']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.inventory)['reorder-point']['post']>[0]
      options?: Parameters<(typeof client.inventory)['reorder-point']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoryReorderPointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory['reorder-point'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoryReorderPoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['reorder-point']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.inventory)['reorder-point']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.inventory)['reorder-point']['post']>[0]
          options?: Parameters<(typeof client.inventory)['reorder-point']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoryReorderPointMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventorySafetyStockMutationKey() {
  return ['inventory', '/inventory/safety-stock', 'POST'] as const
}

export function getPostInventorySafetyStockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['safety-stock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['safety-stock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.inventory)['safety-stock']['post']>[0]
      options?: Parameters<(typeof client.inventory)['safety-stock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventorySafetyStockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory['safety-stock'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventorySafetyStock<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['safety-stock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.inventory)['safety-stock']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.inventory)['safety-stock']['post']>[0]
          options?: Parameters<(typeof client.inventory)['safety-stock']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventorySafetyStockMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoryServiceLevelMutationKey() {
  return ['inventory', '/inventory/service-level', 'POST'] as const
}

export function getPostInventoryServiceLevelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['service-level']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['service-level']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.inventory)['service-level']['post']>[0]
      options?: Parameters<(typeof client.inventory)['service-level']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoryServiceLevelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory['service-level'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoryServiceLevel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['service-level']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.inventory)['service-level']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.inventory)['service-level']['post']>[0]
          options?: Parameters<(typeof client.inventory)['service-level']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoryServiceLevelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoryTurnsMutationKey() {
  return ['inventory', '/inventory/turns', 'POST'] as const
}

export function getPostInventoryTurnsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.turns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inventory.turns.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.inventory.turns.post>[0]
      options?: Parameters<typeof client.inventory.turns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoryTurnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory.turns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoryTurns<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.turns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.inventory.turns.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.inventory.turns.post>[0]
          options?: Parameters<typeof client.inventory.turns.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoryTurnsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLifecycleManyToOneMutationKey() {
  return ['lifecycle', '/lifecycle/many-to-one', 'POST'] as const
}

export function getPostLifecycleManyToOneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lifecycle)['many-to-one']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.lifecycle)['many-to-one']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.lifecycle)['many-to-one']['post']>[0]
      options?: Parameters<(typeof client.lifecycle)['many-to-one']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLifecycleManyToOneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lifecycle['many-to-one'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLifecycleManyToOne<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lifecycle)['many-to-one']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lifecycle)['many-to-one']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.lifecycle)['many-to-one']['post']>[0]
          options?: Parameters<(typeof client.lifecycle)['many-to-one']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLifecycleManyToOneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLifecycleOneToOneMutationKey() {
  return ['lifecycle', '/lifecycle/one-to-one', 'POST'] as const
}

export function getPostLifecycleOneToOneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lifecycle)['one-to-one']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.lifecycle)['one-to-one']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.lifecycle)['one-to-one']['post']>[0]
      options?: Parameters<(typeof client.lifecycle)['one-to-one']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLifecycleOneToOneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lifecycle['one-to-one'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLifecycleOneToOne<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lifecycle)['one-to-one']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lifecycle)['one-to-one']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.lifecycle)['one-to-one']['post']>[0]
          options?: Parameters<(typeof client.lifecycle)['one-to-one']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLifecycleOneToOneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOutlierMutationKey() {
  return ['outlier', '/outlier', 'POST'] as const
}

export function getPostOutlierMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.outlier.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.outlier.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.outlier.post>[0]
      options?: Parameters<typeof client.outlier.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOutlierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.outlier.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOutlier<
  TError = Exclude<Awaited<ReturnType<typeof client.outlier.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.outlier.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.outlier.post>[0]
          options?: Parameters<typeof client.outlier.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOutlierMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPortfolioMutationKey() {
  return ['portfolio', '/portfolio', 'POST'] as const
}

export function getPostPortfolioMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.portfolio.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.post>[0]
      options?: Parameters<typeof client.portfolio.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfolio<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.portfolio.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.portfolio.post>[0]
          options?: Parameters<typeof client.portfolio.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfolioMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPortfolioAbcMutationKey() {
  return ['portfolio', '/portfolio/abc', 'POST'] as const
}

export function getPostPortfolioAbcMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.abc.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.portfolio.abc.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.abc.post>[0]
      options?: Parameters<typeof client.portfolio.abc.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAbcMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.abc.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfolioAbc<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.abc.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.portfolio.abc.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.portfolio.abc.post>[0]
          options?: Parameters<typeof client.portfolio.abc.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfolioAbcMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPortfolioFileToPortfolioMutationKey() {
  return ['portfolio', '/portfolio/file-to-portfolio', 'POST'] as const
}

export function getPostPortfolioFileToPortfolioMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio)['file-to-portfolio']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio)['file-to-portfolio']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio)['file-to-portfolio']['post']>[0]
      options?: Parameters<(typeof client.portfolio)['file-to-portfolio']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioFileToPortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio['file-to-portfolio'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfolioFileToPortfolio<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio)['file-to-portfolio']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.portfolio)['file-to-portfolio']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.portfolio)['file-to-portfolio']['post']>[0]
          options?: Parameters<(typeof client.portfolio)['file-to-portfolio']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfolioFileToPortfolioMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPortfolioForecastPerformanceRewindMutationKey() {
  return ['portfolio', '/portfolio/forecast-performance-rewind', 'POST'] as const
}

export function getPostPortfolioForecastPerformanceRewindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio)['forecast-performance-rewind']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio)['forecast-performance-rewind']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio)['forecast-performance-rewind']['post']>[0]
      options?: Parameters<(typeof client.portfolio)['forecast-performance-rewind']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioForecastPerformanceRewindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio['forecast-performance-rewind'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfolioForecastPerformanceRewind<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio)['forecast-performance-rewind']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.portfolio)['forecast-performance-rewind']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.portfolio)['forecast-performance-rewind']['post']>[0]
          options?: Parameters<(typeof client.portfolio)['forecast-performance-rewind']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfolioForecastPerformanceRewindMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPortfolioXyzMutationKey() {
  return ['portfolio', '/portfolio/xyz', 'POST'] as const
}

export function getPostPortfolioXyzMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.xyz.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.portfolio.xyz.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.xyz.post>[0]
      options?: Parameters<typeof client.portfolio.xyz.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioXyzMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.xyz.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfolioXyz<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.xyz.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.portfolio.xyz.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.portfolio.xyz.post>[0]
          options?: Parameters<typeof client.portfolio.xyz.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfolioXyzMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPricingBundlePricingMutationKey() {
  return ['pricing', '/pricing/bundle-pricing', 'POST'] as const
}

export function getPostPricingBundlePricingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['bundle-pricing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['bundle-pricing']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.pricing)['bundle-pricing']['post']>[0]
      options?: Parameters<(typeof client.pricing)['bundle-pricing']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPricingBundlePricingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pricing['bundle-pricing'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPricingBundlePricing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['bundle-pricing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pricing)['bundle-pricing']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.pricing)['bundle-pricing']['post']>[0]
          options?: Parameters<(typeof client.pricing)['bundle-pricing']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPricingBundlePricingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPricingCompetitivePricingMutationKey() {
  return ['pricing', '/pricing/competitive-pricing', 'POST'] as const
}

export function getPostPricingCompetitivePricingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['competitive-pricing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['competitive-pricing']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.pricing)['competitive-pricing']['post']>[0]
      options?: Parameters<(typeof client.pricing)['competitive-pricing']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPricingCompetitivePricingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pricing['competitive-pricing'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPricingCompetitivePricing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['competitive-pricing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pricing)['competitive-pricing']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.pricing)['competitive-pricing']['post']>[0]
          options?: Parameters<(typeof client.pricing)['competitive-pricing']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPricingCompetitivePricingMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPricingCostPlusPricingMutationKey() {
  return ['pricing', '/pricing/cost-plus-pricing', 'POST'] as const
}

export function getPostPricingCostPlusPricingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['cost-plus-pricing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['cost-plus-pricing']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.pricing)['cost-plus-pricing']['post']>[0]
      options?: Parameters<(typeof client.pricing)['cost-plus-pricing']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPricingCostPlusPricingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pricing['cost-plus-pricing'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPricingCostPlusPricing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['cost-plus-pricing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pricing)['cost-plus-pricing']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.pricing)['cost-plus-pricing']['post']>[0]
          options?: Parameters<(typeof client.pricing)['cost-plus-pricing']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPricingCostPlusPricingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPricingDecoyPricingMutationKey() {
  return ['pricing', '/pricing/decoy-pricing', 'POST'] as const
}

export function getPostPricingDecoyPricingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['decoy-pricing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['decoy-pricing']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.pricing)['decoy-pricing']['post']>[0]
      options?: Parameters<(typeof client.pricing)['decoy-pricing']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPricingDecoyPricingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pricing['decoy-pricing'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPricingDecoyPricing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['decoy-pricing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pricing)['decoy-pricing']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.pricing)['decoy-pricing']['post']>[0]
          options?: Parameters<(typeof client.pricing)['decoy-pricing']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPricingDecoyPricingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPricingOddPricingMutationKey() {
  return ['pricing', '/pricing/odd-pricing', 'POST'] as const
}

export function getPostPricingOddPricingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['odd-pricing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['odd-pricing']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.pricing)['odd-pricing']['post']>[0]
      options?: Parameters<(typeof client.pricing)['odd-pricing']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPricingOddPricingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pricing['odd-pricing'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPricingOddPricing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['odd-pricing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pricing)['odd-pricing']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.pricing)['odd-pricing']['post']>[0]
          options?: Parameters<(typeof client.pricing)['odd-pricing']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPricingOddPricingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPricingPenetrationPricingMutationKey() {
  return ['pricing', '/pricing/penetration-pricing', 'POST'] as const
}

export function getPostPricingPenetrationPricingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['penetration-pricing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['penetration-pricing']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.pricing)['penetration-pricing']['post']>[0]
      options?: Parameters<(typeof client.pricing)['penetration-pricing']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPricingPenetrationPricingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pricing['penetration-pricing'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPricingPenetrationPricing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['penetration-pricing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pricing)['penetration-pricing']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.pricing)['penetration-pricing']['post']>[0]
          options?: Parameters<(typeof client.pricing)['penetration-pricing']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPricingPenetrationPricingMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPricingPriceElasticityOfDemandMutationKey() {
  return ['pricing', '/pricing/price-elasticity-of-demand', 'POST'] as const
}

export function getPostPricingPriceElasticityOfDemandMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['price-elasticity-of-demand']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['price-elasticity-of-demand']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.pricing)['price-elasticity-of-demand']['post']>[0]
      options?: Parameters<(typeof client.pricing)['price-elasticity-of-demand']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPricingPriceElasticityOfDemandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pricing['price-elasticity-of-demand'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPricingPriceElasticityOfDemand<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['price-elasticity-of-demand']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pricing)['price-elasticity-of-demand']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.pricing)['price-elasticity-of-demand']['post']>[0]
          options?: Parameters<(typeof client.pricing)['price-elasticity-of-demand']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPricingPriceElasticityOfDemandMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportPerformanceSkuRationalizationPlanningLevelIdQueryKey(
  params: Parameters<(typeof client.report.performance)['sku-rationalization']>[0],
) {
  return ['report', '/report/performance/sku-rationalization/{planningLevelId}', params] as const
}

export function getReportPerformanceSkuRationalizationPlanningLevelIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.report.performance)['sku-rationalization']>[0],
  options?: Parameters<
    ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportPerformanceSkuRationalizationPlanningLevelIdQueryKey>
  >({
    queryKey: getReportPerformanceSkuRationalizationPlanningLevelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.performance['sku-rationalization'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportPerformanceSkuRationalizationPlanningLevelId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.report.performance)['sku-rationalization']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPerformanceSkuRationalizationPlanningLevelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReportPerformanceSkuRationalizationPlanningLevelIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportPerformanceSkuRationalizationPlanningLevelId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.report.performance)['sku-rationalization']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPerformanceSkuRationalizationPlanningLevelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReportPerformanceSkuRationalizationPlanningLevelIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReportPerformancePlanningLevelIdQueryKey(
  params: Parameters<typeof client.report.performance>[0],
) {
  return ['report', '/report/performance/{planningLevelId}', params] as const
}

export function getReportPerformancePlanningLevelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.performance>[0],
  options?: Parameters<ReturnType<typeof client.report.performance>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportPerformancePlanningLevelIdQueryKey>
  >({
    queryKey: getReportPerformancePlanningLevelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report
        .performance(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportPerformancePlanningLevelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.performance>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPerformancePlanningLevelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.performance>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReportPerformancePlanningLevelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportPerformancePlanningLevelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.performance>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPerformancePlanningLevelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.performance>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReportPerformancePlanningLevelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReportPlanningLevelOrganizationQueryKey() {
  return ['report', '/report/planning-level/organization'] as const
}

export function getReportPlanningLevelOrganizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.report)['planning-level']['organization']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportPlanningLevelOrganizationQueryKey>
  >({
    queryKey: getReportPlanningLevelOrganizationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report['planning-level'].organization.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportPlanningLevelOrganization<
  TData = Extract<
    Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPlanningLevelOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.report)['planning-level']['organization']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReportPlanningLevelOrganizationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportPlanningLevelOrganization<
  TData = Extract<
    Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPlanningLevelOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.report)['planning-level']['organization']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReportPlanningLevelOrganizationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReportPlanningLevelUserQueryKey() {
  return ['report', '/report/planning-level/user'] as const
}

export function getReportPlanningLevelUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.report)['planning-level']['user']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportPlanningLevelUserQueryKey>
  >({
    queryKey: getReportPlanningLevelUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report['planning-level'].user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportPlanningLevelUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPlanningLevelUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.report)['planning-level']['user']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportPlanningLevelUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportPlanningLevelUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportPlanningLevelUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.report)['planning-level']['user']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportPlanningLevelUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportUserQueryKey() {
  return ['report', '/report/user'] as const
}

export function getReportUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.report.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.user.get>>['error'], null>,
>(options?: Parameters<typeof client.report.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.report.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportUserQueryKey>
  >({
    queryKey: getReportUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportUser<
  TData = Extract<Awaited<ReturnType<typeof client.report.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportUser<
  TData = Extract<Awaited<ReturnType<typeof client.report.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
