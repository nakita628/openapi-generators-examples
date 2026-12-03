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

export function get_20200301Key() {
  return ['20200301'] as const
}

export function getAccessPoliciesKey() {
  return ['access-policies'] as const
}

export function getAssetModelsKey() {
  return ['asset-models'] as const
}

export function getAssetsKey() {
  return ['assets'] as const
}

export function getConfigurationKey() {
  return ['configuration'] as const
}

export function getDashboardsKey() {
  return ['dashboards'] as const
}

export function getDashboardsProjectIdKey() {
  return ['dashboards#projectId'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getLoggingKey() {
  return ['logging'] as const
}

export function getPortalsKey() {
  return ['portals'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getProjectsPortalIdKey() {
  return ['projects#portalId'] as const
}

export function getPropertiesKey() {
  return ['properties'] as const
}

export function getTagsResourceArnKey() {
  return ['tags#resourceArn'] as const
}

export function getTagsResourceArnTagKeysKey() {
  return ['tags#resourceArn&tagKeys'] as const
}

export function getTimeseriesKey() {
  return ['timeseries'] as const
}

export function getPostAssetsAssetIdAssociateMutationKey() {
  return ['assets', '/assets/{assetId}/associate', 'POST'] as const
}

export function getPostAssetsAssetIdAssociateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['associate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['associate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assets>['associate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.assets>['associate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsAssetIdAssociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).associate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssetsAssetIdAssociate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['associate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['associate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.assets>['associate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.assets>['associate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssetsAssetIdAssociateMutationOptions<TError, TOnMutateResult>(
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

export function getPostTimeseriesAssociateAliasAssetIdPropertyIdMutationKey() {
  return ['timeseries', '/timeseries/associate/#alias&assetId&propertyId', 'POST'] as const
}

export function getPostTimeseriesAssociateAliasAssetIdPropertyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.timeseries.associate)['#alias&assetId&propertyId']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.timeseries.associate)['#alias&assetId&propertyId']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.timeseries.associate)['#alias&assetId&propertyId']['post']>[0]
      options: Parameters<
        (typeof client.timeseries.associate)['#alias&assetId&propertyId']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimeseriesAssociateAliasAssetIdPropertyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.timeseries.associate['#alias&assetId&propertyId'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostTimeseriesAssociateAliasAssetIdPropertyId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.timeseries.associate)['#alias&assetId&propertyId']['post']>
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
            ReturnType<(typeof client.timeseries.associate)['#alias&assetId&propertyId']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.timeseries.associate)['#alias&assetId&propertyId']['post']
          >[0]
          options: Parameters<
            (typeof client.timeseries.associate)['#alias&assetId&propertyId']['post']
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
  const mutationDefaults = getPostTimeseriesAssociateAliasAssetIdPropertyIdMutationOptions<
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

export function getPostProjectsProjectIdAssetsAssociateMutationKey() {
  return ['projects', '/projects/{projectId}/assets/associate', 'POST'] as const
}

export function getPostProjectsProjectIdAssetsAssociateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['associate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['associate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['assets']['associate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['assets']['associate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdAssetsAssociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).assets.associate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdAssetsAssociate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['associate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['associate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['assets']['associate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['assets']['associate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdAssetsAssociateMutationOptions<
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

export function getPostProjectsProjectIdAssetsDisassociateMutationKey() {
  return ['projects', '/projects/{projectId}/assets/disassociate', 'POST'] as const
}

export function getPostProjectsProjectIdAssetsDisassociateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['assets']['disassociate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['disassociate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['assets']['disassociate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['assets']['disassociate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdAssetsDisassociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).assets.disassociate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdAssetsDisassociate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['assets']['disassociate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['disassociate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['assets']['disassociate']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.projects>['assets']['disassociate']['post']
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
  const mutationDefaults = getPostProjectsProjectIdAssetsDisassociateMutationOptions<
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

export function getPostPropertiesBatchAggregatesMutationKey() {
  return ['properties', '/properties/batch/aggregates', 'POST'] as const
}

export function getPostPropertiesBatchAggregatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.properties.batch.aggregates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.properties.batch.aggregates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.properties.batch.aggregates.post>[0]
      options?: Parameters<typeof client.properties.batch.aggregates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPropertiesBatchAggregatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.properties.batch.aggregates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPropertiesBatchAggregates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.properties.batch.aggregates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.properties.batch.aggregates.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.properties.batch.aggregates.post>[0]
          options?: Parameters<typeof client.properties.batch.aggregates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPropertiesBatchAggregatesMutationOptions<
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

export function getPostPropertiesBatchLatestMutationKey() {
  return ['properties', '/properties/batch/latest', 'POST'] as const
}

export function getPostPropertiesBatchLatestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.properties.batch.latest.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.properties.batch.latest.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.properties.batch.latest.post>[0]
      options?: Parameters<typeof client.properties.batch.latest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPropertiesBatchLatestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.properties.batch.latest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPropertiesBatchLatest<
  TError = Exclude<Awaited<ReturnType<typeof client.properties.batch.latest.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.properties.batch.latest.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.properties.batch.latest.post>[0]
          options?: Parameters<typeof client.properties.batch.latest.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPropertiesBatchLatestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPropertiesBatchHistoryMutationKey() {
  return ['properties', '/properties/batch/history', 'POST'] as const
}

export function getPostPropertiesBatchHistoryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.properties.batch.history.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.properties.batch.history.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.properties.batch.history.post>[0]
      options?: Parameters<typeof client.properties.batch.history.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPropertiesBatchHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.properties.batch.history.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPropertiesBatchHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.properties.batch.history.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.properties.batch.history.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.properties.batch.history.post>[0]
          options?: Parameters<typeof client.properties.batch.history.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPropertiesBatchHistoryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPropertiesMutationKey() {
  return ['properties', '/properties', 'POST'] as const
}

export function getPostPropertiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.properties.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.properties.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.properties.post>[0]
      options?: Parameters<typeof client.properties.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.properties.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProperties<
  TError = Exclude<Awaited<ReturnType<typeof client.properties.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.properties.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.properties.post>[0]
          options?: Parameters<typeof client.properties.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPropertiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccessPoliciesQueryKey(
  options?: Parameters<(typeof client)['access-policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['access-policies', '/access-policies', keyArgs] as const
}

export function getAccessPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['access-policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['access-policies']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['access-policies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['access-policies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccessPoliciesQueryKey>
  >({
    queryKey: getAccessPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['access-policies'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccessPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['access-policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['access-policies']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['access-policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['access-policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccessPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccessPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['access-policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['access-policies']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['access-policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['access-policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccessPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccessPoliciesMutationKey() {
  return ['access-policies', '/access-policies', 'POST'] as const
}

export function getPostAccessPoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['access-policies']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['access-policies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['access-policies']['post']>[0]
      options?: Parameters<(typeof client)['access-policies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccessPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['access-policies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccessPolicies<
  TError = Exclude<Awaited<ReturnType<(typeof client)['access-policies']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['access-policies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['access-policies']['post']>[0]
          options?: Parameters<(typeof client)['access-policies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccessPoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssetsQueryKey(options?: Parameters<typeof client.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets', keyArgs] as const
}

export function getAssetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(options?: Parameters<typeof client.assets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsQueryKey>
  >({
    queryKey: getAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssets<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssets<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAssetsMutationKey() {
  return ['assets', '/assets', 'POST'] as const
}

export function getPostAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.post>[0]
      options?: Parameters<typeof client.assets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.assets.post>[0]
          options?: Parameters<typeof client.assets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssetModelsQueryKey(
  options?: Parameters<(typeof client)['asset-models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['asset-models', '/asset-models', keyArgs] as const
}

export function getAssetModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['asset-models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['asset-models']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['asset-models']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['asset-models']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetModelsQueryKey>
  >({
    queryKey: getAssetModelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['asset-models'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssetModels<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['asset-models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['asset-models']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['asset-models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['asset-models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssetModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssetModels<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['asset-models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['asset-models']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['asset-models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['asset-models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssetModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAssetModelsMutationKey() {
  return ['asset-models', '/asset-models', 'POST'] as const
}

export function getPostAssetModelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['asset-models']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['asset-models']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['asset-models']['post']>[0]
      options?: Parameters<(typeof client)['asset-models']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['asset-models'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssetModels<
  TError = Exclude<Awaited<ReturnType<(typeof client)['asset-models']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['asset-models']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['asset-models']['post']>[0]
          options?: Parameters<(typeof client)['asset-models']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssetModelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostJobsMutationKey() {
  return ['jobs', '/jobs', 'POST'] as const
}

export function getPostJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.jobs.post>[0]
      options?: Parameters<typeof client.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.jobs.post>[0]
          options?: Parameters<typeof client.jobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDashboardsMutationKey() {
  return ['dashboards', '/dashboards', 'POST'] as const
}

export function getPostDashboardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dashboards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dashboards.post>[0]
      options?: Parameters<typeof client.dashboards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDashboardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDashboards<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dashboards.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dashboards.post>[0]
          options?: Parameters<typeof client.dashboards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDashboardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200301GatewaysQueryKey(
  options?: Parameters<(typeof client)['20200301']['gateways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['20200301', '/20200301/gateways', keyArgs] as const
}

export function get20200301GatewaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['20200301']['gateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['20200301']['gateways']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['20200301']['gateways']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['20200301']['gateways']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200301GatewaysQueryKey>
  >({
    queryKey: get20200301GatewaysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['20200301'].gateways.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20200301Gateways<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['20200301']['gateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['20200301']['gateways']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['20200301']['gateways']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200301GatewaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['20200301']['gateways']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20200301GatewaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20200301Gateways<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['20200301']['gateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['20200301']['gateways']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['20200301']['gateways']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200301GatewaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['20200301']['gateways']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20200301GatewaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20200301GatewaysMutationKey() {
  return ['20200301', '/20200301/gateways', 'POST'] as const
}

export function getPost20200301GatewaysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['20200301']['gateways']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['20200301']['gateways']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['20200301']['gateways']['post']>[0]
      options?: Parameters<(typeof client)['20200301']['gateways']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200301GatewaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['20200301'].gateways.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200301Gateways<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['20200301']['gateways']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['20200301']['gateways']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['20200301']['gateways']['post']>[0]
          options?: Parameters<(typeof client)['20200301']['gateways']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20200301GatewaysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPortalsQueryKey(options?: Parameters<typeof client.portals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portals', '/portals', keyArgs] as const
}

export function getPortalsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.portals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portals.get>>['error'], null>,
>(options?: Parameters<typeof client.portals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.portals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPortalsQueryKey>
  >({
    queryKey: getPortalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.portals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePortals<
  TData = Extract<Awaited<ReturnType<typeof client.portals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.portals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPortalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.portals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPortalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePortals<
  TData = Extract<Awaited<ReturnType<typeof client.portals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.portals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPortalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.portals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPortalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPortalsMutationKey() {
  return ['portals', '/portals', 'POST'] as const
}

export function getPostPortalsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.portals.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.portals.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.portals.post>[0]
      options?: Parameters<typeof client.portals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortals<
  TError = Exclude<Awaited<ReturnType<typeof client.portals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.portals.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.portals.post>[0]
          options?: Parameters<typeof client.portals.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortalsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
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

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.projects.post>[0]
          options?: Parameters<typeof client.projects.post>[1]
        },
        TOnMutateResult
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

export function getAccessPoliciesAccessPolicyIdQueryKey(
  params: Parameters<(typeof client)['access-policies']>[0],
) {
  return ['access-policies', '/access-policies/{accessPolicyId}', params] as const
}

export function getAccessPoliciesAccessPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['access-policies']>[0],
  options?: Parameters<ReturnType<(typeof client)['access-policies']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccessPoliciesAccessPolicyIdQueryKey>
  >({
    queryKey: getAccessPoliciesAccessPolicyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['access-policies'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccessPoliciesAccessPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['access-policies']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessPoliciesAccessPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['access-policies']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccessPoliciesAccessPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccessPoliciesAccessPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['access-policies']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessPoliciesAccessPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['access-policies']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccessPoliciesAccessPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccessPoliciesAccessPolicyIdMutationKey() {
  return ['access-policies', '/access-policies/{accessPolicyId}', 'PUT'] as const
}

export function getPutAccessPoliciesAccessPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['access-policies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['access-policies']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['access-policies']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccessPoliciesAccessPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['access-policies'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccessPoliciesAccessPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['access-policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['access-policies']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['access-policies']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccessPoliciesAccessPolicyIdMutationOptions<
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

export function getDeleteAccessPoliciesAccessPolicyIdMutationKey() {
  return ['access-policies', '/access-policies/{accessPolicyId}', 'DELETE'] as const
}

export function getDeleteAccessPoliciesAccessPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['access-policies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['access-policies']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['access-policies']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccessPoliciesAccessPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['access-policies'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccessPoliciesAccessPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['access-policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['access-policies']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['access-policies']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['access-policies']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccessPoliciesAccessPolicyIdMutationOptions<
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

export function getAssetsAssetIdQueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{assetId}', params, keyArgs] as const
}

export function getAssetsAssetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetIdQueryKey>
  >({
    queryKey: getAssetsAssetIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssetsAssetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssetsAssetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAssetsAssetIdMutationKey() {
  return ['assets', '/assets/{assetId}', 'PUT'] as const
}

export function getPutAssetsAssetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assets>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.assets>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.assets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssetsAssetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.assets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.assets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAssetsAssetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAssetsAssetIdMutationKey() {
  return ['assets', '/assets/{assetId}', 'DELETE'] as const
}

export function getDeleteAssetsAssetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.assets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.assets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssetsAssetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.assets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.assets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAssetsAssetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssetModelsAssetModelIdQueryKey(
  params: Parameters<(typeof client)['asset-models']>[0],
  options?: Parameters<ReturnType<(typeof client)['asset-models']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['asset-models', '/asset-models/{assetModelId}', params, keyArgs] as const
}

export function getAssetModelsAssetModelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['asset-models']>[0],
  options?: Parameters<ReturnType<(typeof client)['asset-models']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetModelsAssetModelIdQueryKey>
  >({
    queryKey: getAssetModelsAssetModelIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['asset-models'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssetModelsAssetModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['asset-models']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetModelsAssetModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['asset-models']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAssetModelsAssetModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssetModelsAssetModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['asset-models']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetModelsAssetModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['asset-models']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAssetModelsAssetModelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAssetModelsAssetModelIdMutationKey() {
  return ['asset-models', '/asset-models/{assetModelId}', 'PUT'] as const
}

export function getPutAssetModelsAssetModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['asset-models']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['asset-models']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['asset-models']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssetModelsAssetModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['asset-models'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssetModelsAssetModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['asset-models']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['asset-models']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['asset-models']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAssetModelsAssetModelIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAssetModelsAssetModelIdMutationKey() {
  return ['asset-models', '/asset-models/{assetModelId}', 'DELETE'] as const
}

export function getDeleteAssetModelsAssetModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['asset-models']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['asset-models']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['asset-models']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssetModelsAssetModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['asset-models'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssetModelsAssetModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['asset-models']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['asset-models']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['asset-models']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAssetModelsAssetModelIdMutationOptions<TError, TOnMutateResult>(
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

export function getDashboardsDashboardIdQueryKey(params: Parameters<typeof client.dashboards>[0]) {
  return ['dashboards', '/dashboards/{dashboardId}', params] as const
}

export function getDashboardsDashboardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardsDashboardIdQueryKey>
  >({
    queryKey: getDashboardsDashboardIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dashboards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardsDashboardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDashboardsDashboardIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDashboardsDashboardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDashboardsDashboardIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDashboardsDashboardIdMutationKey() {
  return ['dashboards', '/dashboards/{dashboardId}', 'PUT'] as const
}

export function getPutDashboardsDashboardIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dashboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dashboards>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dashboards>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDashboardsDashboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDashboardsDashboardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dashboards>['put']>[0]
          options?: Parameters<ReturnType<typeof client.dashboards>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDashboardsDashboardIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDashboardsDashboardIdMutationKey() {
  return ['dashboards', '/dashboards/{dashboardId}', 'DELETE'] as const
}

export function getDeleteDashboardsDashboardIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dashboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dashboards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dashboards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDashboardsDashboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDashboardsDashboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dashboards>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dashboards>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDashboardsDashboardIdMutationOptions<TError, TOnMutateResult>(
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

export function get20200301GatewaysGatewayIdQueryKey(
  params: Parameters<(typeof client)['20200301']['gateways']>[0],
) {
  return ['20200301', '/20200301/gateways/{gatewayId}', params] as const
}

export function get20200301GatewaysGatewayIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['20200301']['gateways']>[0],
  options?: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200301GatewaysGatewayIdQueryKey>
  >({
    queryKey: get20200301GatewaysGatewayIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['20200301']
        .gateways(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200301GatewaysGatewayId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['20200301']['gateways']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200301GatewaysGatewayIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200301GatewaysGatewayIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200301GatewaysGatewayId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['20200301']['gateways']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200301GatewaysGatewayIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200301GatewaysGatewayIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut20200301GatewaysGatewayIdMutationKey() {
  return ['20200301', '/20200301/gateways/{gatewayId}', 'PUT'] as const
}

export function getPut20200301GatewaysGatewayIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['20200301']['gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200301GatewaysGatewayIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['20200301'].gateways(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200301GatewaysGatewayId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['20200301']['gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut20200301GatewaysGatewayIdMutationOptions<TError, TOnMutateResult>(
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

export function getDelete20200301GatewaysGatewayIdMutationKey() {
  return ['20200301', '/20200301/gateways/{gatewayId}', 'DELETE'] as const
}

export function getDelete20200301GatewaysGatewayIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['20200301']['gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200301GatewaysGatewayIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['20200301'].gateways(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200301GatewaysGatewayId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['20200301']['gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20200301GatewaysGatewayIdMutationOptions<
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

export function getPortalsPortalIdQueryKey(params: Parameters<typeof client.portals>[0]) {
  return ['portals', '/portals/{portalId}', params] as const
}

export function getPortalsPortalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portals>[0],
  options?: Parameters<ReturnType<typeof client.portals>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.portals>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPortalsPortalIdQueryKey>
  >({
    queryKey: getPortalsPortalIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePortalsPortalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortalsPortalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPortalsPortalIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePortalsPortalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortalsPortalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPortalsPortalIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutPortalsPortalIdMutationKey() {
  return ['portals', '/portals/{portalId}', 'PUT'] as const
}

export function getPutPortalsPortalIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portals>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.portals>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.portals>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portals>['put']>[0]
      options?: Parameters<ReturnType<typeof client.portals>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPortalsPortalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portals(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPortalsPortalId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portals>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.portals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portals>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.portals>['put']>[0]
          options?: Parameters<ReturnType<typeof client.portals>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPortalsPortalIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePortalsPortalIdMutationKey() {
  return ['portals', '/portals/{portalId}', 'DELETE'] as const
}

export function getDeletePortalsPortalIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portals>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.portals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portals>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.portals>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.portals>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePortalsPortalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portals(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePortalsPortalId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portals>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.portals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portals>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.portals>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.portals>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePortalsPortalIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{projectId}', params] as const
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

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutProjectsProjectIdMutationKey() {
  return ['projects', '/projects/{projectId}', 'PUT'] as const
}

export function getPutProjectsProjectIdMutationOptions<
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
    mutationKey: getPutProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectsProjectIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdMutationKey() {
  return ['projects', '/projects/{projectId}', 'DELETE'] as const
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

export function useDeleteProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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

export function getPostTimeseriesDeleteIndexMutationKey() {
  return ['timeseries', '/timeseries/delete/', 'POST'] as const
}

export function getPostTimeseriesDeleteIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.timeseries.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.timeseries.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.timeseries.delete.post>[0]
      options?: Parameters<typeof client.timeseries.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimeseriesDeleteIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.timeseries.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimeseriesDeleteIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.timeseries.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.timeseries.delete.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.timeseries.delete.post>[0]
          options?: Parameters<typeof client.timeseries.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimeseriesDeleteIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssetsAssetIdPropertiesPropertyIdQueryKey(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['properties']>[0],
) {
  return ['assets', '/assets/{assetId}/properties/{propertyId}', params, params2] as const
}

export function getAssetsAssetIdPropertiesPropertyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['properties']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['properties']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['properties']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.assets>['properties']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['properties']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetIdPropertiesPropertyIdQueryKey>
  >({
    queryKey: getAssetsAssetIdPropertiesPropertyIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .properties(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsAssetIdPropertiesPropertyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['properties']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['properties']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['properties']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['properties']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetIdPropertiesPropertyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.assets>['properties']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAssetsAssetIdPropertiesPropertyIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssetsAssetIdPropertiesPropertyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['properties']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['properties']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['properties']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['properties']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetIdPropertiesPropertyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.assets>['properties']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAssetsAssetIdPropertiesPropertyIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAssetsAssetIdPropertiesPropertyIdMutationKey() {
  return ['assets', '/assets/{assetId}/properties/{propertyId}', 'PUT'] as const
}

export function getPutAssetsAssetIdPropertiesPropertyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['properties']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['properties']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['properties']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.assets>['properties']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.assets>['properties']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssetsAssetIdPropertiesPropertyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).properties(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssetsAssetIdPropertiesPropertyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['properties']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['properties']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['properties']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.assets>['properties']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.assets>['properties']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAssetsAssetIdPropertiesPropertyIdMutationOptions<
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

export function getJobsJobIdQueryKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{jobId}', params] as const
}

export function getJobsJobIdQueryOptions<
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
    ReturnType<typeof getJobsJobIdQueryKey>
  >({
    queryKey: getJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigurationAccountEncryptionQueryKey() {
  return ['configuration', '/configuration/account/encryption'] as const
}

export function getConfigurationAccountEncryptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.configuration.account.encryption.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.configuration.account.encryption.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.configuration.account.encryption.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.configuration.account.encryption.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConfigurationAccountEncryptionQueryKey>
  >({
    queryKey: getConfigurationAccountEncryptionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.configuration.account.encryption.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfigurationAccountEncryption<
  TData = Extract<
    Awaited<ReturnType<typeof client.configuration.account.encryption.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.configuration.account.encryption.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.configuration.account.encryption.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigurationAccountEncryptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configuration.account.encryption.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConfigurationAccountEncryptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConfigurationAccountEncryption<
  TData = Extract<
    Awaited<ReturnType<typeof client.configuration.account.encryption.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.configuration.account.encryption.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.configuration.account.encryption.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigurationAccountEncryptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configuration.account.encryption.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConfigurationAccountEncryptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostConfigurationAccountEncryptionMutationKey() {
  return ['configuration', '/configuration/account/encryption', 'POST'] as const
}

export function getPostConfigurationAccountEncryptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.configuration.account.encryption.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.configuration.account.encryption.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.configuration.account.encryption.post>[0]
      options?: Parameters<typeof client.configuration.account.encryption.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConfigurationAccountEncryptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.configuration.account.encryption.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConfigurationAccountEncryption<
  TError = Exclude<
    Awaited<ReturnType<typeof client.configuration.account.encryption.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.configuration.account.encryption.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.configuration.account.encryption.post>[0]
          options?: Parameters<typeof client.configuration.account.encryption.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConfigurationAccountEncryptionMutationOptions<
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

export function get20200301GatewaysGatewayIdCapabilityCapabilityNamespaceQueryKey(
  params: Parameters<(typeof client)['20200301']['gateways']>[0],
  params2: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['capability']>[0],
) {
  return [
    '20200301',
    '/20200301/gateways/{gatewayId}/capability/{capabilityNamespace}',
    params,
    params2,
  ] as const
}

export function get20200301GatewaysGatewayIdCapabilityCapabilityNamespaceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['20200301']['gateways']>[0],
  params2: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['capability']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200301GatewaysGatewayIdCapabilityCapabilityNamespaceQueryKey>
  >({
    queryKey: get20200301GatewaysGatewayIdCapabilityCapabilityNamespaceQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['20200301']
        .gateways(params)
        .capability(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200301GatewaysGatewayIdCapabilityCapabilityNamespace<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['20200301']['gateways']>[0],
  params2: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['capability']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200301GatewaysGatewayIdCapabilityCapabilityNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200301GatewaysGatewayIdCapabilityCapabilityNamespaceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200301GatewaysGatewayIdCapabilityCapabilityNamespace<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['20200301']['gateways']>[0],
  params2: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['capability']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200301GatewaysGatewayIdCapabilityCapabilityNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200301GatewaysGatewayIdCapabilityCapabilityNamespaceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLoggingQueryKey() {
  return ['logging', '/logging'] as const
}

export function getLoggingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logging.get>>['error'], null>,
>(options?: Parameters<typeof client.logging.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLoggingQueryKey>
  >({
    queryKey: getLoggingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logging.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogging<
  TData = Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logging.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLoggingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logging.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLoggingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogging<
  TData = Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logging.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLoggingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logging.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLoggingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutLoggingMutationKey() {
  return ['logging', '/logging', 'PUT'] as const
}

export function getPutLoggingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.logging.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.logging.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.logging.put>[0]
      options?: Parameters<typeof client.logging.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLoggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logging.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLogging<
  TError = Exclude<Awaited<ReturnType<typeof client.logging.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.logging.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.logging.put>[0]
          options?: Parameters<typeof client.logging.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLoggingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConfigurationAccountStorageQueryKey() {
  return ['configuration', '/configuration/account/storage'] as const
}

export function getConfigurationAccountStorageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.configuration.account.storage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.configuration.account.storage.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.configuration.account.storage.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.configuration.account.storage.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConfigurationAccountStorageQueryKey>
  >({
    queryKey: getConfigurationAccountStorageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.configuration.account.storage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfigurationAccountStorage<
  TData = Extract<
    Awaited<ReturnType<typeof client.configuration.account.storage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.configuration.account.storage.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.configuration.account.storage.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigurationAccountStorageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configuration.account.storage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConfigurationAccountStorageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConfigurationAccountStorage<
  TData = Extract<
    Awaited<ReturnType<typeof client.configuration.account.storage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.configuration.account.storage.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.configuration.account.storage.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigurationAccountStorageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configuration.account.storage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConfigurationAccountStorageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostConfigurationAccountStorageMutationKey() {
  return ['configuration', '/configuration/account/storage', 'POST'] as const
}

export function getPostConfigurationAccountStorageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.configuration.account.storage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.configuration.account.storage.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.configuration.account.storage.post>[0]
      options?: Parameters<typeof client.configuration.account.storage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConfigurationAccountStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.configuration.account.storage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConfigurationAccountStorage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.configuration.account.storage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.configuration.account.storage.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.configuration.account.storage.post>[0]
          options?: Parameters<typeof client.configuration.account.storage.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConfigurationAccountStorageMutationOptions<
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

export function getTimeseriesDescribeIndexQueryKey(
  options?: Parameters<typeof client.timeseries.describe.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timeseries', '/timeseries/describe/', keyArgs] as const
}

export function getTimeseriesDescribeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.timeseries.describe.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeseries.describe.get>>['error'], null>,
>(options?: Parameters<typeof client.timeseries.describe.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.timeseries.describe.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimeseriesDescribeIndexQueryKey>
  >({
    queryKey: getTimeseriesDescribeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.timeseries.describe.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTimeseriesDescribeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.timeseries.describe.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeseries.describe.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.timeseries.describe.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeseriesDescribeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timeseries.describe.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTimeseriesDescribeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimeseriesDescribeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.timeseries.describe.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeseries.describe.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.timeseries.describe.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeseriesDescribeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timeseries.describe.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTimeseriesDescribeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAssetsAssetIdDisassociateMutationKey() {
  return ['assets', '/assets/{assetId}/disassociate', 'POST'] as const
}

export function getPostAssetsAssetIdDisassociateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['disassociate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['disassociate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assets>['disassociate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.assets>['disassociate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsAssetIdDisassociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).disassociate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssetsAssetIdDisassociate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['disassociate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['disassociate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.assets>['disassociate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.assets>['disassociate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssetsAssetIdDisassociateMutationOptions<TError, TOnMutateResult>(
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

export function getPostTimeseriesDisassociateAliasAssetIdPropertyIdMutationKey() {
  return ['timeseries', '/timeseries/disassociate/#alias&assetId&propertyId', 'POST'] as const
}

export function getPostTimeseriesDisassociateAliasAssetIdPropertyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.timeseries.disassociate)['#alias&assetId&propertyId']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.timeseries.disassociate)['#alias&assetId&propertyId']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.timeseries.disassociate)['#alias&assetId&propertyId']['post']
      >[0]
      options: Parameters<
        (typeof client.timeseries.disassociate)['#alias&assetId&propertyId']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimeseriesDisassociateAliasAssetIdPropertyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.timeseries.disassociate[
        '#alias&assetId&propertyId'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimeseriesDisassociateAliasAssetIdPropertyId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.timeseries.disassociate)['#alias&assetId&propertyId']['post']>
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
            ReturnType<(typeof client.timeseries.disassociate)['#alias&assetId&propertyId']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.timeseries.disassociate)['#alias&assetId&propertyId']['post']
          >[0]
          options: Parameters<
            (typeof client.timeseries.disassociate)['#alias&assetId&propertyId']['post']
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
  const mutationDefaults = getPostTimeseriesDisassociateAliasAssetIdPropertyIdMutationOptions<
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

export function getPropertiesAggregatesAggregateTypesResolutionStartDateEndDateQueryKey(
  options: Parameters<
    (typeof client.properties)['aggregates#aggregateTypes&resolution&startDate&endDate']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'properties',
    '/properties/aggregates#aggregateTypes&resolution&startDate&endDate',
    keyArgs,
  ] as const
}

export function getPropertiesAggregatesAggregateTypesResolutionStartDateEndDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.properties)['aggregates#aggregateTypes&resolution&startDate&endDate']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.properties)['aggregates#aggregateTypes&resolution&startDate&endDate']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.properties)['aggregates#aggregateTypes&resolution&startDate&endDate']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.properties)['aggregates#aggregateTypes&resolution&startDate&endDate']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPropertiesAggregatesAggregateTypesResolutionStartDateEndDateQueryKey>
  >({
    queryKey: getPropertiesAggregatesAggregateTypesResolutionStartDateEndDateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.properties[
        'aggregates#aggregateTypes&resolution&startDate&endDate'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePropertiesAggregatesAggregateTypesResolutionStartDateEndDate<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.properties)['aggregates#aggregateTypes&resolution&startDate&endDate']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.properties)['aggregates#aggregateTypes&resolution&startDate&endDate']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.properties)['aggregates#aggregateTypes&resolution&startDate&endDate']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPropertiesAggregatesAggregateTypesResolutionStartDateEndDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.properties)['aggregates#aggregateTypes&resolution&startDate&endDate']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPropertiesAggregatesAggregateTypesResolutionStartDateEndDateQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePropertiesAggregatesAggregateTypesResolutionStartDateEndDate<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.properties)['aggregates#aggregateTypes&resolution&startDate&endDate']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.properties)['aggregates#aggregateTypes&resolution&startDate&endDate']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.properties)['aggregates#aggregateTypes&resolution&startDate&endDate']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPropertiesAggregatesAggregateTypesResolutionStartDateEndDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.properties)['aggregates#aggregateTypes&resolution&startDate&endDate']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPropertiesAggregatesAggregateTypesResolutionStartDateEndDateQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPropertiesLatestQueryKey(
  options?: Parameters<typeof client.properties.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['properties', '/properties/latest', keyArgs] as const
}

export function getPropertiesLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.properties.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.properties.latest.get>>['error'], null>,
>(options?: Parameters<typeof client.properties.latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.properties.latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPropertiesLatestQueryKey>
  >({
    queryKey: getPropertiesLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.properties.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePropertiesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.properties.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.properties.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.properties.latest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPropertiesLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.properties.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPropertiesLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePropertiesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.properties.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.properties.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.properties.latest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPropertiesLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.properties.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPropertiesLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPropertiesHistoryQueryKey(
  options?: Parameters<typeof client.properties.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['properties', '/properties/history', keyArgs] as const
}

export function getPropertiesHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.properties.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.properties.history.get>>['error'], null>,
>(options?: Parameters<typeof client.properties.history.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.properties.history.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPropertiesHistoryQueryKey>
  >({
    queryKey: getPropertiesHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.properties.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePropertiesHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.properties.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.properties.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.properties.history.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPropertiesHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.properties.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPropertiesHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePropertiesHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.properties.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.properties.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.properties.history.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPropertiesHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.properties.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPropertiesHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsTypeQueryKey(
  options: Parameters<
    (typeof client.properties)['interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'properties',
    '/properties/interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type',
    keyArgs,
  ] as const
}

export function getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.properties)['interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.properties)['interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.properties)['interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.properties)['interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsTypeQueryKey
    >
  >({
    queryKey:
      getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsTypeQueryKey(
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.properties[
        'interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsType<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.properties)['interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.properties)['interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.properties)['interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.properties)['interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsTypeQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsType<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.properties)['interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.properties)['interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.properties)['interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.properties)['interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsTypeQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAssetModelsAssetModelIdPropertiesQueryKey(
  params: Parameters<(typeof client)['asset-models']>[0],
  options?: Parameters<ReturnType<(typeof client)['asset-models']>['properties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['asset-models', '/asset-models/{assetModelId}/properties', params, keyArgs] as const
}

export function getAssetModelsAssetModelIdPropertiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['properties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['asset-models']>[0],
  options?: Parameters<ReturnType<(typeof client)['asset-models']>['properties']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['properties']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetModelsAssetModelIdPropertiesQueryKey>
  >({
    queryKey: getAssetModelsAssetModelIdPropertiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['asset-models'](params).properties.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssetModelsAssetModelIdProperties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['properties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['asset-models']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['properties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetModelsAssetModelIdPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['asset-models']>['properties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAssetModelsAssetModelIdPropertiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssetModelsAssetModelIdProperties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['properties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['asset-models']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['asset-models']>['properties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetModelsAssetModelIdPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['asset-models']>['properties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAssetModelsAssetModelIdPropertiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAssetsAssetIdPropertiesQueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['properties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{assetId}/properties', params, keyArgs] as const
}

export function getAssetsAssetIdPropertiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['properties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['properties']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['properties']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetIdPropertiesQueryKey>
  >({
    queryKey: getAssetsAssetIdPropertiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .properties.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsAssetIdProperties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['properties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['properties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetIdPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['properties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAssetsAssetIdPropertiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssetsAssetIdProperties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['properties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['properties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetIdPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['properties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAssetsAssetIdPropertiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAssetsAssetIdAssetRelationshipsTraversalTypeQueryKey(
  params: Parameters<typeof client.assets>[0],
  options: Parameters<
    ReturnType<typeof client.assets>['assetRelationships#traversalType']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{assetId}/assetRelationships#traversalType', params, keyArgs] as const
}

export function getAssetsAssetIdAssetRelationshipsTraversalTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.assets>['assetRelationships#traversalType']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assets>['assetRelationships#traversalType']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options: Parameters<
    ReturnType<typeof client.assets>['assetRelationships#traversalType']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.assets>['assetRelationships#traversalType']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetIdAssetRelationshipsTraversalTypeQueryKey>
  >({
    queryKey: getAssetsAssetIdAssetRelationshipsTraversalTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        ['assetRelationships#traversalType'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsAssetIdAssetRelationshipsTraversalType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.assets>['assetRelationships#traversalType']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assets>['assetRelationships#traversalType']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.assets>['assetRelationships#traversalType']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetIdAssetRelationshipsTraversalTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.assets>['assetRelationships#traversalType']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAssetsAssetIdAssetRelationshipsTraversalTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssetsAssetIdAssetRelationshipsTraversalType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.assets>['assetRelationships#traversalType']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assets>['assetRelationships#traversalType']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.assets>['assetRelationships#traversalType']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetIdAssetRelationshipsTraversalTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.assets>['assetRelationships#traversalType']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAssetsAssetIdAssetRelationshipsTraversalTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAssetsAssetIdHierarchiesQueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['hierarchies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{assetId}/hierarchies', params, keyArgs] as const
}

export function getAssetsAssetIdHierarchiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['hierarchies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['hierarchies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['hierarchies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['hierarchies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetIdHierarchiesQueryKey>
  >({
    queryKey: getAssetsAssetIdHierarchiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .hierarchies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsAssetIdHierarchies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['hierarchies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['hierarchies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['hierarchies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetIdHierarchiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['hierarchies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAssetsAssetIdHierarchiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssetsAssetIdHierarchies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['hierarchies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['hierarchies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['hierarchies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetIdHierarchiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['hierarchies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAssetsAssetIdHierarchiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDashboardsProjectIdQueryKey(
  options: Parameters<(typeof client)['dashboards#projectId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboards#projectId', '/dashboards#projectId', keyArgs] as const
}

export function getDashboardsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dashboards#projectId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dashboards#projectId']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['dashboards#projectId']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dashboards#projectId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardsProjectIdQueryKey>
  >({
    queryKey: getDashboardsProjectIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dashboards#projectId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardsProjectId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dashboards#projectId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dashboards#projectId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['dashboards#projectId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['dashboards#projectId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDashboardsProjectIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDashboardsProjectId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dashboards#projectId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dashboards#projectId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['dashboards#projectId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['dashboards#projectId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDashboardsProjectIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectsProjectIdAssetsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/assets', params, keyArgs] as const
}

export function getProjectsProjectIdAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['assets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdAssetsQueryKey>
  >({
    queryKey: getProjectsProjectIdAssetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdAssetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdAssetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsPortalIdQueryKey(
  options: Parameters<(typeof client)['projects#portalId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects#portalId', '/projects#portalId', keyArgs] as const
}

export function getProjectsPortalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['projects#portalId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['projects#portalId']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['projects#portalId']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['projects#portalId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsPortalIdQueryKey>
  >({
    queryKey: getProjectsPortalIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['projects#portalId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsPortalId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['projects#portalId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['projects#portalId']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['projects#portalId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsPortalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['projects#portalId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getProjectsPortalIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsPortalId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['projects#portalId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['projects#portalId']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['projects#portalId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsPortalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['projects#portalId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getProjectsPortalIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  options: Parameters<(typeof client)['tags#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags#resourceArn', '/tags#resourceArn', keyArgs] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['tags#resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags#resourceArn', '/tags#resourceArn', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['tags#resourceArn']['post']>[0]
      options: Parameters<(typeof client)['tags#resourceArn']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tags#resourceArn'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['tags#resourceArn']['post']>[0]
          options: Parameters<(typeof client)['tags#resourceArn']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTimeseriesIndexQueryKey(options?: Parameters<typeof client.timeseries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timeseries', '/timeseries/', keyArgs] as const
}

export function getTimeseriesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.timeseries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeseries.get>>['error'], null>,
>(options?: Parameters<typeof client.timeseries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.timeseries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimeseriesIndexQueryKey>
  >({
    queryKey: getTimeseriesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.timeseries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTimeseriesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.timeseries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeseries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.timeseries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimeseriesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timeseries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTimeseriesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimeseriesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.timeseries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeseries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.timeseries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimeseriesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timeseries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTimeseriesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteTagsResourceArnTagKeysMutationKey() {
  return ['tags#resourceArn&tagKeys', '/tags#resourceArn&tagKeys', 'DELETE'] as const
}

export function getDeleteTagsResourceArnTagKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[0]
      options: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsResourceArnTagKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tags#resourceArn&tagKeys'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsResourceArnTagKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[0]
          options: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTagsResourceArnTagKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20200301GatewaysGatewayIdCapabilityMutationKey() {
  return ['20200301', '/20200301/gateways/{gatewayId}/capability', 'POST'] as const
}

export function getPost20200301GatewaysGatewayIdCapabilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['20200301']['gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['20200301']['gateways']>['capability']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['20200301']['gateways']>['capability']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200301GatewaysGatewayIdCapabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['20200301']
        .gateways(params)
        .capability.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200301GatewaysGatewayIdCapability<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['20200301']['gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['20200301']['gateways']>['capability']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['20200301']['gateways']>['capability']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['20200301']['gateways']>['capability']['post']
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
  const mutationDefaults = getPost20200301GatewaysGatewayIdCapabilityMutationOptions<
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
