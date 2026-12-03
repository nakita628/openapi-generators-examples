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

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1CodeReferencesMutationKey() {
  return ['v1', '/v1/code-references', 'POST'] as const
}

export function getPostV1CodeReferencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['code-references']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['code-references']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['code-references']['post']>[0]
      options?: Parameters<(typeof client.v1)['code-references']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CodeReferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['code-references'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CodeReferences<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['code-references']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['code-references']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['code-references']['post']>[0]
          options?: Parameters<(typeof client.v1)['code-references']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CodeReferencesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CodeReferencesDeleteReportsMutationKey() {
  return ['v1', '/v1/code-references/delete-reports', 'POST'] as const
}

export function getPostV1CodeReferencesDeleteReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['code-references']['delete-reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['code-references']['delete-reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['code-references']['delete-reports']['post']>[0]
      options?: Parameters<(typeof client.v1)['code-references']['delete-reports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CodeReferencesDeleteReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['code-references']['delete-reports'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CodeReferencesDeleteReports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['code-references']['delete-reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['code-references']['delete-reports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['code-references']['delete-reports']['post']>[0]
          options?: Parameters<(typeof client.v1)['code-references']['delete-reports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CodeReferencesDeleteReportsMutationOptions<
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

export function getV1ConfigsConfigIdQueryKey(params: Parameters<typeof client.v1.configs>[0]) {
  return ['v1', '/v1/configs/{configId}', params] as const
}

export function getV1ConfigsConfigIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: Parameters<ReturnType<typeof client.v1.configs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigsConfigIdQueryKey>
  >({
    queryKey: getV1ConfigsConfigIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .configs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConfigsConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigsConfigIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ConfigsConfigIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ConfigsConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigsConfigIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ConfigsConfigIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1ConfigsConfigIdMutationKey() {
  return ['v1', '/v1/configs/{configId}', 'PUT'] as const
}

export function getPutV1ConfigsConfigIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.configs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.configs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.configs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.configs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ConfigsConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.configs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ConfigsConfigId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.configs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.configs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.configs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ConfigsConfigIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ConfigsConfigIdMutationKey() {
  return ['v1', '/v1/configs/{configId}', 'DELETE'] as const
}

export function getDeleteV1ConfigsConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.configs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.configs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.configs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ConfigsConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.configs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ConfigsConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.configs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.configs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ConfigsConfigIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1ConfigsConfigIdDeletedSettingsQueryKey(
  params: Parameters<typeof client.v1.configs>[0],
) {
  return ['v1', '/v1/configs/{configId}/deleted-settings', params] as const
}

export function getV1ConfigsConfigIdDeletedSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: Parameters<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigsConfigIdDeletedSettingsQueryKey>
  >({
    queryKey: getV1ConfigsConfigIdDeletedSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .configs(params)
        ['deleted-settings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConfigsConfigIdDeletedSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigsConfigIdDeletedSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConfigsConfigIdDeletedSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConfigsConfigIdDeletedSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigsConfigIdDeletedSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configs>['deleted-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConfigsConfigIdDeletedSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ConfigsConfigIdEnvironmentsEnvironmentIdQueryKey(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
) {
  return ['v1', '/v1/configs/{configId}/environments/{environmentId}', params, params2] as const
}

export function getV1ConfigsConfigIdEnvironmentsEnvironmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigsConfigIdEnvironmentsEnvironmentIdQueryKey>
  >({
    queryKey: getV1ConfigsConfigIdEnvironmentsEnvironmentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .configs(params)
        .environments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConfigsConfigIdEnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigsConfigIdEnvironmentsEnvironmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConfigsConfigIdEnvironmentsEnvironmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConfigsConfigIdEnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigsConfigIdEnvironmentsEnvironmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConfigsConfigIdEnvironmentsEnvironmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesQueryKey(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
) {
  return [
    'v1',
    '/v1/configs/{configId}/environments/{environmentId}/values',
    params,
    params2,
  ] as const
}

export function getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesQueryKey>
  >({
    queryKey: getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .configs(params)
        .environments(params2)
        .values.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConfigsConfigIdEnvironmentsEnvironmentIdValues<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConfigsConfigIdEnvironmentsEnvironmentIdValues<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  params2: Parameters<ReturnType<typeof client.v1.configs>['environments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.configs>['environments']>['values']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ConfigsConfigIdSettingsQueryKey(
  params: Parameters<typeof client.v1.configs>[0],
) {
  return ['v1', '/v1/configs/{configId}/settings', params] as const
}

export function getV1ConfigsConfigIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: Parameters<ReturnType<typeof client.v1.configs>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigsConfigIdSettingsQueryKey>
  >({
    queryKey: getV1ConfigsConfigIdSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .configs(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConfigsConfigIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigsConfigIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configs>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConfigsConfigIdSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConfigsConfigIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigsConfigIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configs>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConfigsConfigIdSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ConfigsConfigIdSettingsMutationKey() {
  return ['v1', '/v1/configs/{configId}/settings', 'POST'] as const
}

export function getPostV1ConfigsConfigIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.configs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.configs>['settings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.configs>['settings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConfigsConfigIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.configs(params).settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConfigsConfigIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.configs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configs>['settings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.configs>['settings']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.configs>['settings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConfigsConfigIdSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getV1EnvironmentsEnvironmentIdQueryKey(
  params: Parameters<typeof client.v1.environments>[0],
) {
  return ['v1', '/v1/environments/{environmentId}', params] as const
}

export function getV1EnvironmentsEnvironmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: Parameters<ReturnType<typeof client.v1.environments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EnvironmentsEnvironmentIdQueryKey>
  >({
    queryKey: getV1EnvironmentsEnvironmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .environments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1EnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EnvironmentsEnvironmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1EnvironmentsEnvironmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1EnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EnvironmentsEnvironmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1EnvironmentsEnvironmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1EnvironmentsEnvironmentIdMutationKey() {
  return ['v1', '/v1/environments/{environmentId}', 'PUT'] as const
}

export function getPutV1EnvironmentsEnvironmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.environments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.environments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EnvironmentsEnvironmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.environments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.environments>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.environments>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.environments>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1EnvironmentsEnvironmentIdMutationOptions<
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

export function getDeleteV1EnvironmentsEnvironmentIdMutationKey() {
  return ['v1', '/v1/environments/{environmentId}', 'DELETE'] as const
}

export function getDeleteV1EnvironmentsEnvironmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1EnvironmentsEnvironmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.environments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1EnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.environments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.environments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.environments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1EnvironmentsEnvironmentIdMutationOptions<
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

export function getPostV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyMutationKey() {
  return [
    'v1',
    '/v1/environments/{environmentId}/settings/{settingId}/integrationLinks/{integrationLinkType}/{key}',
    'POST',
  ] as const
}

export function getPostV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
          >
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
            >
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
          >
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
          >
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .environments(params)
        .settings(params2)
        .integrationLinks(params3)(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
          >
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
    >
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.environments>['settings']
                  >['integrationLinks']
                >
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.environments>['settings']
                >['integrationLinks']
              >
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.environments>['settings']
                >['integrationLinks']
              >
            >['post']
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
  const mutationDefaults =
    getPostV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyMutationKey() {
  return [
    'v1',
    '/v1/environments/{environmentId}/settings/{settingId}/integrationLinks/{integrationLinkType}/{key}',
    'DELETE',
  ] as const
}

export function getDeleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
            >
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
          >
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
          >
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .environments(params)
        .settings(params2)
        .integrationLinks(params3)(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.environments>['settings']>['integrationLinks']
    >
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.environments>['settings']
                  >['integrationLinks']
                >
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.environments>['settings']
                >['integrationLinks']
              >
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.environments>['settings']
                >['integrationLinks']
              >
            >['delete']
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
  const mutationDefaults =
    getDeleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1EnvironmentsEnvironmentIdSettingsSettingIdValueQueryKey(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
) {
  return [
    'v1',
    '/v1/environments/{environmentId}/settings/{settingId}/value',
    params,
    params2,
  ] as const
}

export function getV1EnvironmentsEnvironmentIdSettingsSettingIdValueQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EnvironmentsEnvironmentIdSettingsSettingIdValueQueryKey>
  >({
    queryKey: getV1EnvironmentsEnvironmentIdSettingsSettingIdValueQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .environments(params)
        .settings(params2)
        .value.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1EnvironmentsEnvironmentIdSettingsSettingIdValue<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EnvironmentsEnvironmentIdSettingsSettingIdValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1EnvironmentsEnvironmentIdSettingsSettingIdValueQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1EnvironmentsEnvironmentIdSettingsSettingIdValue<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EnvironmentsEnvironmentIdSettingsSettingIdValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1EnvironmentsEnvironmentIdSettingsSettingIdValueQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1EnvironmentsEnvironmentIdSettingsSettingIdValueMutationKey() {
  return ['v1', '/v1/environments/{environmentId}/settings/{settingId}/value', 'PUT'] as const
}

export function getPutV1EnvironmentsEnvironmentIdSettingsSettingIdValueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EnvironmentsEnvironmentIdSettingsSettingIdValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .environments(params)
        .settings(params2)
        .value.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EnvironmentsEnvironmentIdSettingsSettingIdValue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['put']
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
  const mutationDefaults = getPutV1EnvironmentsEnvironmentIdSettingsSettingIdValueMutationOptions<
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

export function getPatchV1EnvironmentsEnvironmentIdSettingsSettingIdValueMutationKey() {
  return ['v1', '/v1/environments/{environmentId}/settings/{settingId}/value', 'PATCH'] as const
}

export function getPatchV1EnvironmentsEnvironmentIdSettingsSettingIdValueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1EnvironmentsEnvironmentIdSettingsSettingIdValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .environments(params)
        .settings(params2)
        .value.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1EnvironmentsEnvironmentIdSettingsSettingIdValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.environments>['settings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.environments>['settings']>['value']['patch']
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
  const mutationDefaults = getPatchV1EnvironmentsEnvironmentIdSettingsSettingIdValueMutationOptions<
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

export function getV1IntegrationLinkIntegrationLinkTypeKeyDetailsQueryKey(
  params: Parameters<typeof client.v1.integrationLink>[0],
  params2: Parameters<ReturnType<typeof client.v1.integrationLink>>[0],
) {
  return ['v1', '/v1/integrationLink/{integrationLinkType}/{key}/details', params, params2] as const
}

export function getV1IntegrationLinkIntegrationLinkTypeKeyDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.integrationLink>[0],
  params2: Parameters<ReturnType<typeof client.v1.integrationLink>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IntegrationLinkIntegrationLinkTypeKeyDetailsQueryKey>
  >({
    queryKey: getV1IntegrationLinkIntegrationLinkTypeKeyDetailsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .integrationLink(params)(params2)
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IntegrationLinkIntegrationLinkTypeKeyDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.integrationLink>[0],
  params2: Parameters<ReturnType<typeof client.v1.integrationLink>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IntegrationLinkIntegrationLinkTypeKeyDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IntegrationLinkIntegrationLinkTypeKeyDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IntegrationLinkIntegrationLinkTypeKeyDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.integrationLink>[0],
  params2: Parameters<ReturnType<typeof client.v1.integrationLink>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IntegrationLinkIntegrationLinkTypeKeyDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.integrationLink>>['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IntegrationLinkIntegrationLinkTypeKeyDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1JiraConnectMutationKey() {
  return ['v1', '/v1/jira/Connect', 'POST'] as const
}

export function getPostV1JiraConnectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jira.Connect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.jira.Connect.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.jira.Connect.post>[0]
      options?: Parameters<typeof client.v1.jira.Connect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JiraConnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jira.Connect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1JiraConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jira.Connect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.jira.Connect.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.jira.Connect.post>[0]
          options?: Parameters<typeof client.v1.jira.Connect.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1JiraConnectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKeyMutationKey() {
  return [
    'v1',
    '/v1/jira/environments/{environmentId}/settings/{settingId}/integrationLinks/{key}',
    'POST',
  ] as const
}

export function getPostV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.jira.environments>['settings']>['integrationLinks']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.jira.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.jira.environments>['settings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.jira.environments>['settings']>['integrationLinks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.jira.environments>['settings']
            >['integrationLinks']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.jira.environments>['settings']>['integrationLinks']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.jira.environments>['settings']>['integrationLinks']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jira
        .environments(params)
        .settings(params2)
        .integrationLinks(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.jira.environments>['settings']>['integrationLinks']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.jira.environments>[0],
  params2: Parameters<ReturnType<typeof client.v1.jira.environments>['settings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.jira.environments>['settings']>['integrationLinks']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.jira.environments>['settings']
                >['integrationLinks']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.jira.environments>['settings']
              >['integrationLinks']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.jira.environments>['settings']
              >['integrationLinks']
            >['post']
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
  const mutationDefaults =
    getPostV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKeyMutationOptions<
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

export function getV1MeQueryKey() {
  return ['v1', '/v1/me'] as const
}

export function getV1MeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1MeQueryKey>
  >({
    queryKey: getV1MeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Me<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Me<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OrganizationsQueryKey() {
  return ['v1', '/v1/organizations'] as const
}

export function getV1OrganizationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsQueryKey>
  >({
    queryKey: getV1OrganizationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Organizations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1OrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Organizations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1OrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdAuditlogsQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/auditlogs', params, keyArgs] as const
}

export function getV1OrganizationsOrganizationIdAuditlogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdAuditlogsQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdAuditlogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .auditlogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdAuditlogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdAuditlogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdAuditlogsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdAuditlogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdAuditlogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['auditlogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdAuditlogsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OrganizationsOrganizationIdMembersQueryKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/members', params] as const
}

export function getV1OrganizationsOrganizationIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrganizationsOrganizationIdMembersQueryKey>
  >({
    queryKey: getV1OrganizationsOrganizationIdMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OrganizationsOrganizationIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OrganizationsOrganizationIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OrganizationsOrganizationIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrganizationsOrganizationIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.organizations>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OrganizationsOrganizationIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OrganizationsOrganizationIdMembersUserIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/members/{userId}', 'POST'] as const
}

export function getPostV1OrganizationsOrganizationIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .members(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['members']>['post']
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
  const mutationDefaults = getPostV1OrganizationsOrganizationIdMembersUserIdMutationOptions<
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

export function getDeleteV1OrganizationsOrganizationIdMembersUserIdMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/members/{userId}', 'DELETE'] as const
}

export function getDeleteV1OrganizationsOrganizationIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OrganizationsOrganizationIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .organizations(params)
        .members(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OrganizationsOrganizationIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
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
  const mutationDefaults = getDeleteV1OrganizationsOrganizationIdMembersUserIdMutationOptions<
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

export function getPostV1OrganizationsOrganizationIdProductsMutationKey() {
  return ['v1', '/v1/organizations/{organizationId}/products', 'POST'] as const
}

export function getPostV1OrganizationsOrganizationIdProductsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['products']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.organizations>['products']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.organizations>['products']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrganizationsOrganizationIdProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.organizations(params).products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrganizationsOrganizationIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['products']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.organizations>['products']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.organizations>['products']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OrganizationsOrganizationIdProductsMutationOptions<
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

export function getV1PermissionsPermissionGroupIdQueryKey(
  params: Parameters<typeof client.v1.permissions>[0],
) {
  return ['v1', '/v1/permissions/{permissionGroupId}', params] as const
}

export function getV1PermissionsPermissionGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.permissions>[0],
  options?: Parameters<ReturnType<typeof client.v1.permissions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PermissionsPermissionGroupIdQueryKey>
  >({
    queryKey: getV1PermissionsPermissionGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .permissions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PermissionsPermissionGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.permissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PermissionsPermissionGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PermissionsPermissionGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PermissionsPermissionGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.permissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PermissionsPermissionGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PermissionsPermissionGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1PermissionsPermissionGroupIdMutationKey() {
  return ['v1', '/v1/permissions/{permissionGroupId}', 'PUT'] as const
}

export function getPutV1PermissionsPermissionGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.permissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.permissions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.permissions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PermissionsPermissionGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.permissions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PermissionsPermissionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.permissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.permissions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.permissions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PermissionsPermissionGroupIdMutationOptions<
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

export function getDeleteV1PermissionsPermissionGroupIdMutationKey() {
  return ['v1', '/v1/permissions/{permissionGroupId}', 'DELETE'] as const
}

export function getDeleteV1PermissionsPermissionGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.permissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.permissions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.permissions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PermissionsPermissionGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.permissions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PermissionsPermissionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.permissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.permissions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.permissions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.permissions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PermissionsPermissionGroupIdMutationOptions<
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

export function getV1ProductsQueryKey() {
  return ['v1', '/v1/products'] as const
}

export function getV1ProductsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.products.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProductsQueryKey>
  >({
    queryKey: getV1ProductsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Products<
  TData = Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Products<
  TData = Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ProductsProductIdQueryKey(params: Parameters<typeof client.v1.products>[0]) {
  return ['v1', '/v1/products/{productId}', params] as const
}

export function getV1ProductsProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: Parameters<ReturnType<typeof client.v1.products>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProductsProductIdQueryKey>
  >({
    queryKey: getV1ProductsProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .products(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProductsProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProductsProductIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProductsProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProductsProductIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1ProductsProductIdMutationKey() {
  return ['v1', '/v1/products/{productId}', 'PUT'] as const
}

export function getPutV1ProductsProductIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.products>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.products>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProductsProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.products(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.products>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.products>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ProductsProductIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ProductsProductIdMutationKey() {
  return ['v1', '/v1/products/{productId}', 'DELETE'] as const
}

export function getDeleteV1ProductsProductIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.products>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.products>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProductsProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.products(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.products>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.products>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ProductsProductIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1ProductsProductIdAuditlogsQueryKey(
  params: Parameters<typeof client.v1.products>[0],
  options?: Parameters<ReturnType<typeof client.v1.products>['auditlogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/products/{productId}/auditlogs', params, keyArgs] as const
}

export function getV1ProductsProductIdAuditlogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: Parameters<ReturnType<typeof client.v1.products>['auditlogs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProductsProductIdAuditlogsQueryKey>
  >({
    queryKey: getV1ProductsProductIdAuditlogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .products(params)
        .auditlogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProductsProductIdAuditlogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdAuditlogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['auditlogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProductsProductIdAuditlogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProductsProductIdAuditlogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['auditlogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdAuditlogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['auditlogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProductsProductIdAuditlogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ProductsProductIdConfigsQueryKey(
  params: Parameters<typeof client.v1.products>[0],
) {
  return ['v1', '/v1/products/{productId}/configs', params] as const
}

export function getV1ProductsProductIdConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: Parameters<ReturnType<typeof client.v1.products>['configs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProductsProductIdConfigsQueryKey>
  >({
    queryKey: getV1ProductsProductIdConfigsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .products(params)
        .configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProductsProductIdConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProductsProductIdConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProductsProductIdConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProductsProductIdConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ProductsProductIdConfigsMutationKey() {
  return ['v1', '/v1/products/{productId}/configs', 'POST'] as const
}

export function getPostV1ProductsProductIdConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.products>['configs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.products>['configs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProductsProductIdConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.products(params).configs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProductsProductIdConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['configs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.products>['configs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.products>['configs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProductsProductIdConfigsMutationOptions<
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

export function getV1ProductsProductIdEnvironmentsQueryKey(
  params: Parameters<typeof client.v1.products>[0],
) {
  return ['v1', '/v1/products/{productId}/environments', params] as const
}

export function getV1ProductsProductIdEnvironmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: Parameters<ReturnType<typeof client.v1.products>['environments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProductsProductIdEnvironmentsQueryKey>
  >({
    queryKey: getV1ProductsProductIdEnvironmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .products(params)
        .environments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProductsProductIdEnvironments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['environments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProductsProductIdEnvironmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProductsProductIdEnvironments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['environments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProductsProductIdEnvironmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ProductsProductIdEnvironmentsMutationKey() {
  return ['v1', '/v1/products/{productId}/environments', 'POST'] as const
}

export function getPostV1ProductsProductIdEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.products>['environments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.products>['environments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProductsProductIdEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.products(params).environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProductsProductIdEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['environments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.products>['environments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.products>['environments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProductsProductIdEnvironmentsMutationOptions<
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

export function getV1ProductsProductIdMembersQueryKey(
  params: Parameters<typeof client.v1.products>[0],
) {
  return ['v1', '/v1/products/{productId}/members', params] as const
}

export function getV1ProductsProductIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: Parameters<ReturnType<typeof client.v1.products>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProductsProductIdMembersQueryKey>
  >({
    queryKey: getV1ProductsProductIdMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .products(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProductsProductIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProductsProductIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProductsProductIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProductsProductIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ProductsProductIdMembersInviteMutationKey() {
  return ['v1', '/v1/products/{productId}/members/invite', 'POST'] as const
}

export function getPostV1ProductsProductIdMembersInviteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.products>['members']['invite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.products>['members']['invite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.products>['members']['invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProductsProductIdMembersInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.products(params).members.invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProductsProductIdMembersInvite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.products>['members']['invite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['members']['invite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.products>['members']['invite']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.products>['members']['invite']['post']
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
  const mutationDefaults = getPostV1ProductsProductIdMembersInviteMutationOptions<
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

export function getDeleteV1ProductsProductIdMembersUserIdMutationKey() {
  return ['v1', '/v1/products/{productId}/members/{userId}', 'DELETE'] as const
}

export function getDeleteV1ProductsProductIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.products>[0],
  params2: Parameters<ReturnType<typeof client.v1.products>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProductsProductIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .products(params)
        .members(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProductsProductIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.products>[0],
  params2: Parameters<ReturnType<typeof client.v1.products>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.products>['members']>['delete']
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
  const mutationDefaults = getDeleteV1ProductsProductIdMembersUserIdMutationOptions<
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

export function getV1ProductsProductIdPermissionsQueryKey(
  params: Parameters<typeof client.v1.products>[0],
) {
  return ['v1', '/v1/products/{productId}/permissions', params] as const
}

export function getV1ProductsProductIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: Parameters<ReturnType<typeof client.v1.products>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProductsProductIdPermissionsQueryKey>
  >({
    queryKey: getV1ProductsProductIdPermissionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .products(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProductsProductIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProductsProductIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProductsProductIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProductsProductIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ProductsProductIdPermissionsMutationKey() {
  return ['v1', '/v1/products/{productId}/permissions', 'POST'] as const
}

export function getPostV1ProductsProductIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.products>['permissions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.products>['permissions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProductsProductIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.products(params).permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProductsProductIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['permissions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.products>['permissions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.products>['permissions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProductsProductIdPermissionsMutationOptions<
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

export function getV1ProductsProductIdSegmentsQueryKey(
  params: Parameters<typeof client.v1.products>[0],
) {
  return ['v1', '/v1/products/{productId}/segments', params] as const
}

export function getV1ProductsProductIdSegmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: Parameters<ReturnType<typeof client.v1.products>['segments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProductsProductIdSegmentsQueryKey>
  >({
    queryKey: getV1ProductsProductIdSegmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .products(params)
        .segments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProductsProductIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProductsProductIdSegmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProductsProductIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProductsProductIdSegmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ProductsProductIdSegmentsMutationKey() {
  return ['v1', '/v1/products/{productId}/segments', 'POST'] as const
}

export function getPostV1ProductsProductIdSegmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.products>['segments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.products>['segments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProductsProductIdSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.products(params).segments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProductsProductIdSegments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['segments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.products>['segments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.products>['segments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProductsProductIdSegmentsMutationOptions<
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

export function getV1ProductsProductIdTagsQueryKey(
  params: Parameters<typeof client.v1.products>[0],
) {
  return ['v1', '/v1/products/{productId}/tags', params] as const
}

export function getV1ProductsProductIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: Parameters<ReturnType<typeof client.v1.products>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProductsProductIdTagsQueryKey>
  >({
    queryKey: getV1ProductsProductIdTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .products(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProductsProductIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProductsProductIdTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProductsProductIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProductsProductIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.products>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProductsProductIdTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ProductsProductIdTagsMutationKey() {
  return ['v1', '/v1/products/{productId}/tags', 'POST'] as const
}

export function getPostV1ProductsProductIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.products>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.products>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProductsProductIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.products(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProductsProductIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.products>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.products>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.products>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.products>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProductsProductIdTagsMutationOptions<TError, TOnMutateResult>(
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

export function getV1SegmentsSegmentIdQueryKey(params: Parameters<typeof client.v1.segments>[0]) {
  return ['v1', '/v1/segments/{segmentId}', params] as const
}

export function getV1SegmentsSegmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.segments>[0],
  options?: Parameters<ReturnType<typeof client.v1.segments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SegmentsSegmentIdQueryKey>
  >({
    queryKey: getV1SegmentsSegmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .segments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SegmentsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.segments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SegmentsSegmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1SegmentsSegmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SegmentsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.segments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SegmentsSegmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1SegmentsSegmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1SegmentsSegmentIdMutationKey() {
  return ['v1', '/v1/segments/{segmentId}', 'PUT'] as const
}

export function getPutV1SegmentsSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.segments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.segments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.segments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.segments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SegmentsSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.segments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.segments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.segments>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.segments>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.segments>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1SegmentsSegmentIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1SegmentsSegmentIdMutationKey() {
  return ['v1', '/v1/segments/{segmentId}', 'DELETE'] as const
}

export function getDeleteV1SegmentsSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.segments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.segments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.segments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.segments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SegmentsSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.segments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.segments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.segments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.segments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.segments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1SegmentsSegmentIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1SettingsSettingIdQueryKey(params: Parameters<typeof client.v1.settings>[0]) {
  return ['v1', '/v1/settings/{settingId}', params] as const
}

export function getV1SettingsSettingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: Parameters<ReturnType<typeof client.v1.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SettingsSettingIdQueryKey>
  >({
    queryKey: getV1SettingsSettingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SettingsSettingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SettingsSettingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1SettingsSettingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SettingsSettingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SettingsSettingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1SettingsSettingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1SettingsSettingIdMutationKey() {
  return ['v1', '/v1/settings/{settingId}', 'DELETE'] as const
}

export function getDeleteV1SettingsSettingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.settings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SettingsSettingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.settings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SettingsSettingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.settings>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1SettingsSettingIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1SettingsSettingIdMutationKey() {
  return ['v1', '/v1/settings/{settingId}', 'PATCH'] as const
}

export function getPatchV1SettingsSettingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.settings>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.settings>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.settings>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1SettingsSettingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.settings(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1SettingsSettingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.settings>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.settings>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.settings>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1SettingsSettingIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1SettingsSettingKeyOrIdValueQueryKey(
  params: Parameters<typeof client.v1.settings>[0],
) {
  return ['v1', '/v1/settings/{settingKeyOrId}/value', params] as const
}

export function getV1SettingsSettingKeyOrIdValueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: Parameters<ReturnType<typeof client.v1.settings>['value']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SettingsSettingKeyOrIdValueQueryKey>
  >({
    queryKey: getV1SettingsSettingKeyOrIdValueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .settings(params)
        .value.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1SettingsSettingKeyOrIdValue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SettingsSettingKeyOrIdValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.settings>['value']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1SettingsSettingKeyOrIdValueQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SettingsSettingKeyOrIdValue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SettingsSettingKeyOrIdValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.settings>['value']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1SettingsSettingKeyOrIdValueQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1SettingsSettingKeyOrIdValueMutationKey() {
  return ['v1', '/v1/settings/{settingKeyOrId}/value', 'PUT'] as const
}

export function getPutV1SettingsSettingKeyOrIdValueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.settings>['value']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.settings>['value']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SettingsSettingKeyOrIdValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.settings(params).value.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SettingsSettingKeyOrIdValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.settings>['value']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.settings>['value']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1SettingsSettingKeyOrIdValueMutationOptions<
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

export function getPatchV1SettingsSettingKeyOrIdValueMutationKey() {
  return ['v1', '/v1/settings/{settingKeyOrId}/value', 'PATCH'] as const
}

export function getPatchV1SettingsSettingKeyOrIdValueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.settings>['value']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.settings>['value']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1SettingsSettingKeyOrIdValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.settings(params).value.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1SettingsSettingKeyOrIdValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.settings>['value']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.settings>['value']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.settings>['value']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1SettingsSettingKeyOrIdValueMutationOptions<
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

export function getV1TagsTagIdQueryKey(params: Parameters<typeof client.v1.tags>[0]) {
  return ['v1', '/v1/tags/{tagId}', params] as const
}

export function getV1TagsTagIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TagsTagIdQueryKey>
  >({
    queryKey: getV1TagsTagIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TagsTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TagsTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TagsTagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1TagsTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TagsTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TagsTagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1TagsTagIdMutationKey() {
  return ['v1', '/v1/tags/{tagId}', 'PUT'] as const
}

export function getPutV1TagsTagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tags>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tags>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tags(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1TagsTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.tags>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.tags>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1TagsTagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TagsTagIdMutationKey() {
  return ['v1', '/v1/tags/{tagId}', 'DELETE'] as const
}

export function getDeleteV1TagsTagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TagsTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1TagsTagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TagsTagIdSettingsQueryKey(params: Parameters<typeof client.v1.tags>[0]) {
  return ['v1', '/v1/tags/{tagId}/settings', params] as const
}

export function getV1TagsTagIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: Parameters<ReturnType<typeof client.v1.tags>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TagsTagIdSettingsQueryKey>
  >({
    queryKey: getV1TagsTagIdSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .tags(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TagsTagIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TagsTagIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tags>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1TagsTagIdSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TagsTagIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TagsTagIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tags>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TagsTagIdSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
