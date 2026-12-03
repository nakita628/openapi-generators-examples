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

export function getAdminKey() {
  return ['admin'] as const
}

export function getAnalystDataKey() {
  return ['analystData'] as const
}

export function getAttributesKey() {
  return ['attributes'] as const
}

export function getAuthKeysKey() {
  return ['auth_keys'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getEventReportsKey() {
  return ['eventReports'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFeedsKey() {
  return ['feeds'] as const
}

export function getGalaxiesKey() {
  return ['galaxies'] as const
}

export function getGalaxyClustersKey() {
  return ['galaxy_clusters'] as const
}

export function getNoticelistsKey() {
  return ['noticelists'] as const
}

export function getObjectsKey() {
  return ['objects'] as const
}

export function getOrganisationsKey() {
  return ['organisations'] as const
}

export function getServersKey() {
  return ['servers'] as const
}

export function getSharingGroupBlueprintsKey() {
  return ['sharing_group_blueprints'] as const
}

export function getSharingGroupsKey() {
  return ['sharing_groups'] as const
}

export function getSightingsKey() {
  return ['sightings'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTaxonomiesKey() {
  return ['taxonomies'] as const
}

export function getUserSettingsKey() {
  return ['user_settings'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWarninglistsKey() {
  return ['warninglists'] as const
}

export function getPostAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectTypeMutationKey() {
  return [
    'analystData',
    '/analystData/add/{analystType}/{analystObjectUUID}/{analystObjectType}',
    'POST',
  ] as const
}

export function getPostAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.analystData.add>[0],
  params2: Parameters<ReturnType<typeof client.analystData.add>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analystData.add>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analystData
        .add(params)(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.analystData.add>[0],
  params2: Parameters<ReturnType<typeof client.analystData.add>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.analystData.add>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.analystData.add>>>['post']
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
    getPostAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectTypeMutationOptions<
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

export function getPostAnalystDataEditAnalystTypeAnalystDataIDMutationKey() {
  return ['analystData', '/analystData/edit/{analystType}/{analystDataID}', 'POST'] as const
}

export function getPostAnalystDataEditAnalystTypeAnalystDataIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.analystData.edit>[0],
  params2: Parameters<ReturnType<typeof client.analystData.edit>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalystDataEditAnalystTypeAnalystDataIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analystData.edit(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalystDataEditAnalystTypeAnalystDataID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.analystData.edit>[0],
  params2: Parameters<ReturnType<typeof client.analystData.edit>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.analystData.edit>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnalystDataEditAnalystTypeAnalystDataIDMutationOptions<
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

export function getDeleteAnalystDataDeleteAnalystTypeAnalystDataIDMutationKey() {
  return ['analystData', '/analystData/delete/{analystType}/{analystDataID}', 'DELETE'] as const
}

export function getDeleteAnalystDataDeleteAnalystTypeAnalystDataIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.analystData.delete>[0],
  params2: Parameters<ReturnType<typeof client.analystData.delete>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnalystDataDeleteAnalystTypeAnalystDataIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analystData.delete(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnalystDataDeleteAnalystTypeAnalystDataID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.analystData.delete>[0],
  params2: Parameters<ReturnType<typeof client.analystData.delete>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.analystData.delete>>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.analystData.delete>>['delete']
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
  const mutationDefaults = getDeleteAnalystDataDeleteAnalystTypeAnalystDataIDMutationOptions<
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

export function getAnalystDataIndexAnalystTypeQueryKey(
  params: Parameters<typeof client.analystData.index>[0],
) {
  return ['analystData', '/analystData/index/{analystType}', params] as const
}

export function getAnalystDataIndexAnalystTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analystData.index>[0],
  options?: Parameters<ReturnType<typeof client.analystData.index>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalystDataIndexAnalystTypeQueryKey>
  >({
    queryKey: getAnalystDataIndexAnalystTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analystData
        .index(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnalystDataIndexAnalystType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analystData.index>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalystDataIndexAnalystTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analystData.index>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnalystDataIndexAnalystTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnalystDataIndexAnalystType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analystData.index>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analystData.index>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalystDataIndexAnalystTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analystData.index>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnalystDataIndexAnalystTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnalystDataViewAnalystTypeAnalystDataIDQueryKey(
  params: Parameters<typeof client.analystData.view>[0],
  params2: Parameters<ReturnType<typeof client.analystData.view>>[0],
) {
  return [
    'analystData',
    '/analystData/view/{analystType}/{analystDataID}',
    params,
    params2,
  ] as const
}

export function getAnalystDataViewAnalystTypeAnalystDataIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analystData.view>[0],
  params2: Parameters<ReturnType<typeof client.analystData.view>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.analystData.view>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalystDataViewAnalystTypeAnalystDataIDQueryKey>
  >({
    queryKey: getAnalystDataViewAnalystTypeAnalystDataIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analystData
        .view(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnalystDataViewAnalystTypeAnalystDataID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analystData.view>[0],
  params2: Parameters<ReturnType<typeof client.analystData.view>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalystDataViewAnalystTypeAnalystDataIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.analystData.view>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnalystDataViewAnalystTypeAnalystDataIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnalystDataViewAnalystTypeAnalystDataID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analystData.view>[0],
  params2: Parameters<ReturnType<typeof client.analystData.view>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.analystData.view>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalystDataViewAnalystTypeAnalystDataIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.analystData.view>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnalystDataViewAnalystTypeAnalystDataIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAnalystDataIndexMinimalMutationKey() {
  return ['analystData', '/analystData/indexMinimal', 'POST'] as const
}

export function getPostAnalystDataIndexMinimalMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.analystData.indexMinimal.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.analystData.indexMinimal.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.analystData.indexMinimal.post>[0]
      options?: Parameters<typeof client.analystData.indexMinimal.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalystDataIndexMinimalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analystData.indexMinimal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalystDataIndexMinimal<
  TError = Exclude<Awaited<ReturnType<typeof client.analystData.indexMinimal.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.analystData.indexMinimal.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.analystData.indexMinimal.post>[0]
          options?: Parameters<typeof client.analystData.indexMinimal.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnalystDataIndexMinimalMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAttributesRestSearchMutationKey() {
  return ['attributes', '/attributes/restSearch', 'POST'] as const
}

export function getPostAttributesRestSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.restSearch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.attributes.restSearch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.attributes.restSearch.post>[0]
      options?: Parameters<typeof client.attributes.restSearch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttributesRestSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attributes.restSearch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAttributesRestSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.restSearch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.attributes.restSearch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.attributes.restSearch.post>[0]
          options?: Parameters<typeof client.attributes.restSearch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAttributesRestSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAttributesAddEventIdMutationKey() {
  return ['attributes', '/attributes/add/{eventId}', 'POST'] as const
}

export function getPostAttributesAddEventIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.attributes.add>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attributes.add>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.attributes.add>['post']>[0]
      options?: Parameters<ReturnType<typeof client.attributes.add>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttributesAddEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attributes.add(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAttributesAddEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.attributes.add>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attributes.add>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.attributes.add>['post']>[0]
          options?: Parameters<ReturnType<typeof client.attributes.add>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAttributesAddEventIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutAttributesEditAttributeIdMutationKey() {
  return ['attributes', '/attributes/edit/{attributeId}', 'PUT'] as const
}

export function getPutAttributesEditAttributeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.attributes.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attributes.edit>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.attributes.edit>['put']>[0]
      options?: Parameters<ReturnType<typeof client.attributes.edit>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAttributesEditAttributeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attributes.edit(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAttributesEditAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.attributes.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attributes.edit>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.attributes.edit>['put']>[0]
          options?: Parameters<ReturnType<typeof client.attributes.edit>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAttributesEditAttributeIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAttributesDeleteAttributeIdMutationKey() {
  return ['attributes', '/attributes/delete/{attributeId}', 'DELETE'] as const
}

export function getDeleteAttributesDeleteAttributeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.attributes.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attributes.delete>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.attributes.delete>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.attributes.delete>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAttributesDeleteAttributeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attributes.delete(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAttributesDeleteAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.attributes.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attributes.delete>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.attributes.delete>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.attributes.delete>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAttributesDeleteAttributeIdMutationOptions<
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

export function getPostAttributesRestoreAttributeIdMutationKey() {
  return ['attributes', '/attributes/restore/{attributeId}', 'POST'] as const
}

export function getPostAttributesRestoreAttributeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.attributes.restore>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attributes.restore>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.attributes.restore>['post']>[0]
      options?: Parameters<ReturnType<typeof client.attributes.restore>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttributesRestoreAttributeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attributes.restore(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAttributesRestoreAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.attributes.restore>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attributes.restore>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.attributes.restore>['post']>[0]
          options?: Parameters<ReturnType<typeof client.attributes.restore>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAttributesRestoreAttributeIdMutationOptions<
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

export function getPostAttributesRemoveTagAttributeIdTagIdMutationKey() {
  return ['attributes', '/attributes/removeTag/{attributeId}/{tagId}', 'POST'] as const
}

export function getPostAttributesRemoveTagAttributeIdTagIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.attributes.removeTag>[0],
  params2: Parameters<ReturnType<typeof client.attributes.removeTag>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttributesRemoveTagAttributeIdTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attributes.removeTag(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAttributesRemoveTagAttributeIdTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.attributes.removeTag>[0],
  params2: Parameters<ReturnType<typeof client.attributes.removeTag>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.attributes.removeTag>>['post']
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
  const mutationDefaults = getPostAttributesRemoveTagAttributeIdTagIdMutationOptions<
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

export function getAttributesQueryKey() {
  return ['attributes', '/attributes'] as const
}

export function getAttributesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.attributes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.get>>['error'], null>,
>(options?: Parameters<typeof client.attributes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.attributes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAttributesQueryKey>
  >({
    queryKey: getAttributesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.attributes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAttributes<
  TData = Extract<Awaited<ReturnType<typeof client.attributes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.attributes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAttributes<
  TData = Extract<Awaited<ReturnType<typeof client.attributes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.attributes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAttributesViewAttributeIdQueryKey(
  params: Parameters<typeof client.attributes.view>[0],
) {
  return ['attributes', '/attributes/view/{attributeId}', params] as const
}

export function getAttributesViewAttributeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.view>[0],
  options?: Parameters<ReturnType<typeof client.attributes.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttributesViewAttributeIdQueryKey>
  >({
    queryKey: getAttributesViewAttributeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.attributes
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAttributesViewAttributeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributesViewAttributeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attributes.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAttributesViewAttributeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAttributesViewAttributeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attributes.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributesViewAttributeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attributes.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAttributesViewAttributeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAttributesGetAttributeByB64ValueBase64ValueQueryKey(
  params: Parameters<typeof client.attributes.getAttributeByB64Value>[0],
) {
  return ['attributes', '/attributes/getAttributeByB64Value/{base64Value}', params] as const
}

export function getAttributesGetAttributeByB64ValueBase64ValueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.getAttributeByB64Value>[0],
  options?: Parameters<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttributesGetAttributeByB64ValueBase64ValueQueryKey>
  >({
    queryKey: getAttributesGetAttributeByB64ValueBase64ValueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.attributes
        .getAttributeByB64Value(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAttributesGetAttributeByB64ValueBase64Value<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.getAttributeByB64Value>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributesGetAttributeByB64ValueBase64ValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAttributesGetAttributeByB64ValueBase64ValueQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAttributesGetAttributeByB64ValueBase64Value<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.getAttributeByB64Value>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributesGetAttributeByB64ValueBase64ValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attributes.getAttributeByB64Value>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAttributesGetAttributeByB64ValueBase64ValueQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAttributesAttributeStatisticsContextPercentageQueryKey(
  params: Parameters<typeof client.attributes.attributeStatistics>[0],
  params2: Parameters<ReturnType<typeof client.attributes.attributeStatistics>>[0],
) {
  return [
    'attributes',
    '/attributes/attributeStatistics/{context}/{percentage}',
    params,
    params2,
  ] as const
}

export function getAttributesAttributeStatisticsContextPercentageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.attributeStatistics>[0],
  params2: Parameters<ReturnType<typeof client.attributes.attributeStatistics>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttributesAttributeStatisticsContextPercentageQueryKey>
  >({
    queryKey: getAttributesAttributeStatisticsContextPercentageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.attributes
        .attributeStatistics(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAttributesAttributeStatisticsContextPercentage<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.attributeStatistics>[0],
  params2: Parameters<ReturnType<typeof client.attributes.attributeStatistics>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributesAttributeStatisticsContextPercentageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAttributesAttributeStatisticsContextPercentageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAttributesAttributeStatisticsContextPercentage<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.attributes.attributeStatistics>[0],
  params2: Parameters<ReturnType<typeof client.attributes.attributeStatistics>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributesAttributeStatisticsContextPercentageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.attributes.attributeStatistics>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAttributesAttributeStatisticsContextPercentageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAttributesDescribeTypesQueryKey() {
  return ['attributes', '/attributes/describeTypes'] as const
}

export function getAttributesDescribeTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.attributes.describeTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.describeTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.attributes.describeTypes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.attributes.describeTypes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttributesDescribeTypesQueryKey>
  >({
    queryKey: getAttributesDescribeTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.attributes.describeTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAttributesDescribeTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.attributes.describeTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.describeTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.attributes.describeTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributesDescribeTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.attributes.describeTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAttributesDescribeTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAttributesDescribeTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.attributes.describeTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attributes.describeTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.attributes.describeTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributesDescribeTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.attributes.describeTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAttributesDescribeTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAttributesEnrichAttributeIdMutationKey() {
  return ['attributes', '/attributes/enrich/{attributeId}', 'POST'] as const
}

export function getPostAttributesEnrichAttributeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.enrich>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.attributes.enrich>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attributes.enrich>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.attributes.enrich>['post']>[0]
      options?: Parameters<ReturnType<typeof client.attributes.enrich>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttributesEnrichAttributeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attributes.enrich(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAttributesEnrichAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attributes.enrich>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.attributes.enrich>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attributes.enrich>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.attributes.enrich>['post']>[0]
          options?: Parameters<ReturnType<typeof client.attributes.enrich>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAttributesEnrichAttributeIdMutationOptions<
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

export function getPostCollectionsAddMutationKey() {
  return ['collections', '/collections/add', 'POST'] as const
}

export function getPostCollectionsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.collections.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.collections.add.post>[0]
      options?: Parameters<typeof client.collections.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.collections.add.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.collections.add.post>[0]
          options?: Parameters<typeof client.collections.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCollectionsEditCollectionIdMutationKey() {
  return ['collections', '/collections/edit/{collectionId}', 'POST'] as const
}

export function getPostCollectionsEditCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.edit>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections.edit>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections.edit>['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections.edit>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsEditCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.edit(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsEditCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.edit>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections.edit>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections.edit>['post']>[0]
          options?: Parameters<ReturnType<typeof client.collections.edit>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsEditCollectionIdMutationOptions<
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

export function getDeleteCollectionsDeleteCollectionIdMutationKey() {
  return ['collections', '/collections/delete/{collectionId}', 'DELETE'] as const
}

export function getDeleteCollectionsDeleteCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections.delete>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.collections.delete>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.collections.delete>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsDeleteCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.delete(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsDeleteCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections.delete>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.collections.delete>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.collections.delete>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCollectionsDeleteCollectionIdMutationOptions<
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

export function getCollectionsViewCollectionIdQueryKey(
  params: Parameters<typeof client.collections.view>[0],
) {
  return ['collections', '/collections/view/{collectionId}', params] as const
}

export function getCollectionsViewCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections.view>[0],
  options?: Parameters<ReturnType<typeof client.collections.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsViewCollectionIdQueryKey>
  >({
    queryKey: getCollectionsViewCollectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collections
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsViewCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsViewCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsViewCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsViewCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsViewCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsViewCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCollectionsIndexFilterMutationKey() {
  return ['collections', '/collections/index/{filter}', 'POST'] as const
}

export function getPostCollectionsIndexFilterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.index>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections.index>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections.index>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections.index>['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections.index>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsIndexFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.index(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsIndexFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.index>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections.index>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections.index>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections.index>['post']>[0]
          options?: Parameters<ReturnType<typeof client.collections.index>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsIndexFilterMutationOptions<TError, TOnMutateResult>(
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

export function getEventReportsViewEventReportIdQueryKey(
  params: Parameters<typeof client.eventReports.view>[0],
) {
  return ['eventReports', '/eventReports/view/{eventReportId}', params] as const
}

export function getEventReportsViewEventReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventReports.view>[0],
  options?: Parameters<ReturnType<typeof client.eventReports.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventReportsViewEventReportIdQueryKey>
  >({
    queryKey: getEventReportsViewEventReportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eventReports
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventReportsViewEventReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventReports.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventReportsViewEventReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eventReports.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEventReportsViewEventReportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventReportsViewEventReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventReports.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventReports.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventReportsViewEventReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eventReports.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventReportsViewEventReportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEventReportsAddEventIdMutationKey() {
  return ['eventReports', '/eventReports/add/{eventId}', 'POST'] as const
}

export function getPostEventReportsAddEventIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eventReports.add>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventReports.add>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eventReports.add>['post']>[0]
      options?: Parameters<ReturnType<typeof client.eventReports.add>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventReportsAddEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventReports.add(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventReportsAddEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eventReports.add>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventReports.add>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eventReports.add>['post']>[0]
          options?: Parameters<ReturnType<typeof client.eventReports.add>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventReportsAddEventIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostEventReportsEditEventReportIdMutationKey() {
  return ['eventReports', '/eventReports/edit/{eventReportId}', 'POST'] as const
}

export function getPostEventReportsEditEventReportIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.edit>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eventReports.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventReports.edit>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eventReports.edit>['post']>[0]
      options?: Parameters<ReturnType<typeof client.eventReports.edit>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventReportsEditEventReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventReports.edit(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventReportsEditEventReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.edit>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eventReports.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventReports.edit>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.eventReports.edit>['post']>[0]
          options?: Parameters<ReturnType<typeof client.eventReports.edit>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventReportsEditEventReportIdMutationOptions<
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

export function getPostEventReportsDeleteEventReportIdMutationKey() {
  return ['eventReports', '/eventReports/delete/{eventReportId}', 'POST'] as const
}

export function getPostEventReportsDeleteEventReportIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.delete>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eventReports.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventReports.delete>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eventReports.delete>['post']>[0]
      options?: Parameters<ReturnType<typeof client.eventReports.delete>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventReportsDeleteEventReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventReports.delete(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventReportsDeleteEventReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.delete>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eventReports.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventReports.delete>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.eventReports.delete>['post']>[0]
          options?: Parameters<ReturnType<typeof client.eventReports.delete>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventReportsDeleteEventReportIdMutationOptions<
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

export function getPostEventReportsDeleteEventReportIdHardDeleteMutationKey() {
  return ['eventReports', '/eventReports/delete/{eventReportId}/{hardDelete}', 'POST'] as const
}

export function getPostEventReportsDeleteEventReportIdHardDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eventReports.delete>[0],
  params2: Parameters<ReturnType<typeof client.eventReports.delete>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventReportsDeleteEventReportIdHardDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventReports.delete(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventReportsDeleteEventReportIdHardDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eventReports.delete>[0],
  params2: Parameters<ReturnType<typeof client.eventReports.delete>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.eventReports.delete>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventReportsDeleteEventReportIdHardDeleteMutationOptions<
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

export function getPostEventReportsRestoreEventReportIdMutationKey() {
  return ['eventReports', '/eventReports/restore/{eventReportId}', 'POST'] as const
}

export function getPostEventReportsRestoreEventReportIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eventReports.restore>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventReports.restore>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eventReports.restore>['post']>[0]
      options?: Parameters<ReturnType<typeof client.eventReports.restore>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventReportsRestoreEventReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventReports.restore(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventReportsRestoreEventReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventReports.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eventReports.restore>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventReports.restore>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.eventReports.restore>['post']>[0]
          options?: Parameters<ReturnType<typeof client.eventReports.restore>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventReportsRestoreEventReportIdMutationOptions<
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

export function getEventReportsIndexQueryKey() {
  return ['eventReports', '/eventReports/index'] as const
}

export function getEventReportsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventReports.index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventReports.index.get>>['error'], null>,
>(options?: Parameters<typeof client.eventReports.index.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eventReports.index.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventReportsIndexQueryKey>
  >({
    queryKey: getEventReportsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eventReports.index.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEventReportsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventReports.index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventReports.index.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eventReports.index.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventReportsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eventReports.index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventReportsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventReportsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventReports.index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventReports.index.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eventReports.index.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventReportsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eventReports.index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventReportsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEventReportsImportReportFromUrlEventIdMutationKey() {
  return ['eventReports', '/eventReports/importReportFromUrl/{eventId}', 'POST'] as const
}

export function getPostEventReportsImportReportFromUrlEventIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eventReports.importReportFromUrl>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>[0]
      options?: Parameters<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventReportsImportReportFromUrlEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventReports
        .importReportFromUrl(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventReportsImportReportFromUrlEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eventReports.importReportFromUrl>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eventReports.importReportFromUrl>['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.eventReports.importReportFromUrl>['post']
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
  const mutationDefaults = getPostEventReportsImportReportFromUrlEventIdMutationOptions<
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

export function getPostEventsRestSearchMutationKey() {
  return ['events', '/events/restSearch', 'POST'] as const
}

export function getPostEventsRestSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.restSearch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.restSearch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.restSearch.post>[0]
      options?: Parameters<typeof client.events.restSearch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsRestSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.restSearch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsRestSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.events.restSearch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.restSearch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.restSearch.post>[0]
          options?: Parameters<typeof client.events.restSearch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsRestSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEventsAddMutationKey() {
  return ['events', '/events/add', 'POST'] as const
}

export function getPostEventsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.add.post>[0]
      options?: Parameters<typeof client.events.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.events.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.add.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.add.post>[0]
          options?: Parameters<typeof client.events.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutEventsEditEventIdMutationKey() {
  return ['events', '/events/edit/{eventId}', 'PUT'] as const
}

export function getPutEventsEditEventIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events.edit>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.events.edit>['put']>[0]
      options?: Parameters<ReturnType<typeof client.events.edit>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEventsEditEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.edit(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEventsEditEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.events.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events.edit>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.events.edit>['put']>[0]
          options?: Parameters<ReturnType<typeof client.events.edit>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEventsEditEventIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteEventsDeleteEventIdMutationKey() {
  return ['events', '/events/delete/{eventId}', 'DELETE'] as const
}

export function getDeleteEventsDeleteEventIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events.delete>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.events.delete>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.events.delete>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventsDeleteEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.delete(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEventsDeleteEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.events.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events.delete>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.events.delete>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.events.delete>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEventsDeleteEventIdMutationOptions<TError, TOnMutateResult>(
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

export function getEventsQueryKey() {
  return ['events', '/events'] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEventsIndexMutationKey() {
  return ['events', '/events/index', 'POST'] as const
}

export function getPostEventsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.index.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.index.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.index.post>[0]
      options?: Parameters<typeof client.events.index.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.index.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.events.index.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.index.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.index.post>[0]
          options?: Parameters<typeof client.events.index.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventsViewEventIdQueryKey(params: Parameters<typeof client.events.view>[0]) {
  return ['events', '/events/view/{eventId}', params] as const
}

export function getEventsViewEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.view>[0],
  options?: Parameters<ReturnType<typeof client.events.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsViewEventIdQueryKey>
  >({
    queryKey: getEventsViewEventIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsViewEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsViewEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsViewEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsViewEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsViewEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsViewEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEventsPublishEventIdMutationKey() {
  return ['events', '/events/publish/{eventId}', 'POST'] as const
}

export function getPostEventsPublishEventIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.publish>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events.publish>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events.publish>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.events.publish>['post']>[0]
      options?: Parameters<ReturnType<typeof client.events.publish>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsPublishEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.publish(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsPublishEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.publish>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.events.publish>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events.publish>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.events.publish>['post']>[0]
          options?: Parameters<ReturnType<typeof client.events.publish>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsPublishEventIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostEventsUnpublishEventIdMutationKey() {
  return ['events', '/events/unpublish/{eventId}', 'POST'] as const
}

export function getPostEventsUnpublishEventIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.unpublish>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events.unpublish>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events.unpublish>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.events.unpublish>['post']>[0]
      options?: Parameters<ReturnType<typeof client.events.unpublish>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsUnpublishEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.unpublish(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsUnpublishEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.unpublish>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.events.unpublish>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events.unpublish>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.events.unpublish>['post']>[0]
          options?: Parameters<ReturnType<typeof client.events.unpublish>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsUnpublishEventIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostEventsRemoveTagEventIdTagIdMutationKey() {
  return ['events', '/events/removeTag/{eventId}/{tagId}', 'POST'] as const
}

export function getPostEventsRemoveTagEventIdTagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.events.removeTag>[0],
  params2: Parameters<ReturnType<typeof client.events.removeTag>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsRemoveTagEventIdTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.removeTag(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsRemoveTagEventIdTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.events.removeTag>[0],
  params2: Parameters<ReturnType<typeof client.events.removeTag>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.events.removeTag>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsRemoveTagEventIdTagIdMutationOptions<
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

export function getPostEventsEnrichEventEventIdMutationKey() {
  return ['events', '/events/enrichEvent/{eventId}', 'POST'] as const
}

export function getPostEventsEnrichEventEventIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.enrichEvent>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events.enrichEvent>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events.enrichEvent>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.events.enrichEvent>['post']>[0]
      options?: Parameters<ReturnType<typeof client.events.enrichEvent>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsEnrichEventEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.enrichEvent(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsEnrichEventEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.enrichEvent>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.events.enrichEvent>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events.enrichEvent>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.events.enrichEvent>['post']>[0]
          options?: Parameters<ReturnType<typeof client.events.enrichEvent>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsEnrichEventEventIdMutationOptions<TError, TOnMutateResult>(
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

export function getGalaxiesQueryKey() {
  return ['galaxies', '/galaxies'] as const
}

export function getGalaxiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.galaxies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.get>>['error'], null>,
>(options?: Parameters<typeof client.galaxies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.galaxies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGalaxiesQueryKey>
  >({
    queryKey: getGalaxiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.galaxies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGalaxies<
  TData = Extract<Awaited<ReturnType<typeof client.galaxies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.galaxies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGalaxiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.galaxies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGalaxiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGalaxies<
  TData = Extract<Awaited<ReturnType<typeof client.galaxies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.galaxies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGalaxiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.galaxies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGalaxiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGalaxiesMutationKey() {
  return ['galaxies', '/galaxies', 'POST'] as const
}

export function getPostGalaxiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.galaxies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.galaxies.post>[0]
      options?: Parameters<typeof client.galaxies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGalaxiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.galaxies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGalaxies<
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.galaxies.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.galaxies.post>[0]
          options?: Parameters<typeof client.galaxies.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGalaxiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGalaxiesViewGalaxyIdQueryKey(
  params: Parameters<typeof client.galaxies.view>[0],
) {
  return ['galaxies', '/galaxies/view/{galaxyId}', params] as const
}

export function getGalaxiesViewGalaxyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxies.view>[0],
  options?: Parameters<ReturnType<typeof client.galaxies.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGalaxiesViewGalaxyIdQueryKey>
  >({
    queryKey: getGalaxiesViewGalaxyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.galaxies
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGalaxiesViewGalaxyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxies.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGalaxiesViewGalaxyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.galaxies.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGalaxiesViewGalaxyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGalaxiesViewGalaxyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxies.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxies.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGalaxiesViewGalaxyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.galaxies.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGalaxiesViewGalaxyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGalaxiesUpdateMutationKey() {
  return ['galaxies', '/galaxies/update', 'POST'] as const
}

export function getPostGalaxiesUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.galaxies.update.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.galaxies.update.post>[0]
      options?: Parameters<typeof client.galaxies.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGalaxiesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.galaxies.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGalaxiesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.galaxies.update.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.galaxies.update.post>[0]
          options?: Parameters<typeof client.galaxies.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGalaxiesUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGalaxiesDeleteGalaxyIdMutationKey() {
  return ['galaxies', '/galaxies/delete/{galaxyId}', 'DELETE'] as const
}

export function getDeleteGalaxiesDeleteGalaxyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.galaxies.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.galaxies.delete>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.galaxies.delete>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.galaxies.delete>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGalaxiesDeleteGalaxyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.galaxies.delete(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGalaxiesDeleteGalaxyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.galaxies.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxies.delete>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.galaxies.delete>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.galaxies.delete>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGalaxiesDeleteGalaxyIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostGalaxiesImportMutationKey() {
  return ['galaxies', '/galaxies/import', 'POST'] as const
}

export function getPostGalaxiesImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.galaxies.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.galaxies.import.post>[0]
      options?: Parameters<typeof client.galaxies.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGalaxiesImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.galaxies.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGalaxiesImport<
  TError = Exclude<Awaited<ReturnType<typeof client.galaxies.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.galaxies.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.galaxies.import.post>[0]
          options?: Parameters<typeof client.galaxies.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGalaxiesImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGalaxiesExportGalaxyIdMutationKey() {
  return ['galaxies', '/galaxies/export/{galaxyId}', 'POST'] as const
}

export function getPostGalaxiesExportGalaxyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.export>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.galaxies.export>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.galaxies.export>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.galaxies.export>['post']>[0]
      options?: Parameters<ReturnType<typeof client.galaxies.export>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGalaxiesExportGalaxyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.galaxies.export(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGalaxiesExportGalaxyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxies.export>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.galaxies.export>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxies.export>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.galaxies.export>['post']>[0]
          options?: Parameters<ReturnType<typeof client.galaxies.export>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGalaxiesExportGalaxyIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostGalaxyClustersAddGalaxyIdMutationKey() {
  return ['galaxy_clusters', '/galaxy_clusters/add/{galaxyId}', 'POST'] as const
}

export function getPostGalaxyClustersAddGalaxyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.galaxy_clusters.add>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.add>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.galaxy_clusters.add>['post']>[0]
      options?: Parameters<ReturnType<typeof client.galaxy_clusters.add>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGalaxyClustersAddGalaxyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.galaxy_clusters.add(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGalaxyClustersAddGalaxyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.galaxy_clusters.add>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.add>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.galaxy_clusters.add>['post']>[0]
          options?: Parameters<ReturnType<typeof client.galaxy_clusters.add>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGalaxyClustersAddGalaxyIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutGalaxyClustersEditGalaxyClusterIdMutationKey() {
  return ['galaxy_clusters', '/galaxy_clusters/edit/{galaxyClusterId}', 'PUT'] as const
}

export function getPutGalaxyClustersEditGalaxyClusterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.galaxy_clusters.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.edit>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.galaxy_clusters.edit>['put']>[0]
      options?: Parameters<ReturnType<typeof client.galaxy_clusters.edit>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGalaxyClustersEditGalaxyClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.galaxy_clusters.edit(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGalaxyClustersEditGalaxyClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.galaxy_clusters.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.edit>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.galaxy_clusters.edit>['put']>[0]
          options?: Parameters<ReturnType<typeof client.galaxy_clusters.edit>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGalaxyClustersEditGalaxyClusterIdMutationOptions<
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

export function getGalaxyClustersIndexGalaxyIdQueryKey(
  params: Parameters<typeof client.galaxy_clusters.index>[0],
) {
  return ['galaxy_clusters', '/galaxy_clusters/index/{galaxyId}', params] as const
}

export function getGalaxyClustersIndexGalaxyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.index>[0],
  options?: Parameters<ReturnType<typeof client.galaxy_clusters.index>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGalaxyClustersIndexGalaxyIdQueryKey>
  >({
    queryKey: getGalaxyClustersIndexGalaxyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.galaxy_clusters
        .index(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGalaxyClustersIndexGalaxyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.index>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGalaxyClustersIndexGalaxyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.galaxy_clusters.index>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGalaxyClustersIndexGalaxyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGalaxyClustersIndexGalaxyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.index>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGalaxyClustersIndexGalaxyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.galaxy_clusters.index>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGalaxyClustersIndexGalaxyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGalaxyClustersIndexGalaxyIdMutationKey() {
  return ['galaxy_clusters', '/galaxy_clusters/index/{galaxyId}', 'POST'] as const
}

export function getPostGalaxyClustersIndexGalaxyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.galaxy_clusters.index>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.galaxy_clusters.index>['post']>[0]
      options?: Parameters<ReturnType<typeof client.galaxy_clusters.index>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGalaxyClustersIndexGalaxyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.galaxy_clusters.index(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGalaxyClustersIndexGalaxyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.galaxy_clusters.index>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.index>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.galaxy_clusters.index>['post']>[0]
          options?: Parameters<ReturnType<typeof client.galaxy_clusters.index>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGalaxyClustersIndexGalaxyIdMutationOptions<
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

export function getGalaxyClustersViewGalaxyClusterIdQueryKey(
  params: Parameters<typeof client.galaxy_clusters.view>[0],
) {
  return ['galaxy_clusters', '/galaxy_clusters/view/{galaxyClusterId}', params] as const
}

export function getGalaxyClustersViewGalaxyClusterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.view>[0],
  options?: Parameters<ReturnType<typeof client.galaxy_clusters.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGalaxyClustersViewGalaxyClusterIdQueryKey>
  >({
    queryKey: getGalaxyClustersViewGalaxyClusterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.galaxy_clusters
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGalaxyClustersViewGalaxyClusterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGalaxyClustersViewGalaxyClusterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.galaxy_clusters.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGalaxyClustersViewGalaxyClusterIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGalaxyClustersViewGalaxyClusterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.galaxy_clusters.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGalaxyClustersViewGalaxyClusterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.galaxy_clusters.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGalaxyClustersViewGalaxyClusterIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGalaxyClustersPublishGalaxyClusterIdMutationKey() {
  return ['galaxy_clusters', '/galaxy_clusters/publish/{galaxyClusterId}', 'POST'] as const
}

export function getPostGalaxyClustersPublishGalaxyClusterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.publish>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.galaxy_clusters.publish>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.publish>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.galaxy_clusters.publish>['post']>[0]
      options?: Parameters<ReturnType<typeof client.galaxy_clusters.publish>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGalaxyClustersPublishGalaxyClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.galaxy_clusters.publish(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGalaxyClustersPublishGalaxyClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.publish>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.galaxy_clusters.publish>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.publish>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.galaxy_clusters.publish>['post']>[0]
          options?: Parameters<ReturnType<typeof client.galaxy_clusters.publish>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGalaxyClustersPublishGalaxyClusterIdMutationOptions<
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

export function getPostGalaxyClustersUnpublishGalaxyClusterIdMutationKey() {
  return ['galaxy_clusters', '/galaxy_clusters/unpublish/{galaxyClusterId}', 'POST'] as const
}

export function getPostGalaxyClustersUnpublishGalaxyClusterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.galaxy_clusters.unpublish>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>[0]
      options?: Parameters<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGalaxyClustersUnpublishGalaxyClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.galaxy_clusters.unpublish(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGalaxyClustersUnpublishGalaxyClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.galaxy_clusters.unpublish>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>[0]
          options?: Parameters<ReturnType<typeof client.galaxy_clusters.unpublish>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGalaxyClustersUnpublishGalaxyClusterIdMutationOptions<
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

export function getPostGalaxyClustersDeleteGalaxyClusterIdMutationKey() {
  return ['galaxy_clusters', '/galaxy_clusters/delete/{galaxyClusterId}', 'POST'] as const
}

export function getPostGalaxyClustersDeleteGalaxyClusterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.delete>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.galaxy_clusters.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.delete>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.galaxy_clusters.delete>['post']>[0]
      options?: Parameters<ReturnType<typeof client.galaxy_clusters.delete>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGalaxyClustersDeleteGalaxyClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.galaxy_clusters.delete(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGalaxyClustersDeleteGalaxyClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.delete>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.galaxy_clusters.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.delete>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.galaxy_clusters.delete>['post']>[0]
          options?: Parameters<ReturnType<typeof client.galaxy_clusters.delete>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGalaxyClustersDeleteGalaxyClusterIdMutationOptions<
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

export function getPostGalaxyClustersRestoreGalaxyClusterIdMutationKey() {
  return ['galaxy_clusters', '/galaxy_clusters/restore/{galaxyClusterId}', 'POST'] as const
}

export function getPostGalaxyClustersRestoreGalaxyClusterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.galaxy_clusters.restore>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.restore>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.galaxy_clusters.restore>['post']>[0]
      options?: Parameters<ReturnType<typeof client.galaxy_clusters.restore>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGalaxyClustersRestoreGalaxyClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.galaxy_clusters.restore(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGalaxyClustersRestoreGalaxyClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.galaxy_clusters.restore>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.galaxy_clusters.restore>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.galaxy_clusters.restore>['post']>[0]
          options?: Parameters<ReturnType<typeof client.galaxy_clusters.restore>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGalaxyClustersRestoreGalaxyClusterIdMutationOptions<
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

export function getPostUsersInitiatePasswordResetUserIdFirstTimeResetMutationKey() {
  return ['users', '/users/initiatePasswordReset/{userId}/{firstTimeReset}', 'POST'] as const
}

export function getPostUsersInitiatePasswordResetUserIdFirstTimeResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users.initiatePasswordReset>[0],
  params2: Parameters<ReturnType<typeof client.users.initiatePasswordReset>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersInitiatePasswordResetUserIdFirstTimeResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users
        .initiatePasswordReset(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersInitiatePasswordResetUserIdFirstTimeReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users.initiatePasswordReset>[0],
  params2: Parameters<ReturnType<typeof client.users.initiatePasswordReset>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users.initiatePasswordReset>>['post']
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
  const mutationDefaults = getPostUsersInitiatePasswordResetUserIdFirstTimeResetMutationOptions<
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

export function getPostAdminUsersAddMutationKey() {
  return ['admin', '/admin/users/add', 'POST'] as const
}

export function getPostAdminUsersAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.users.add.post>[0]
      options?: Parameters<typeof client.admin.users.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.users.add.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.users.add.post>[0]
          options?: Parameters<typeof client.admin.users.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsersAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAdminUsersEditUserIdMutationKey() {
  return ['admin', '/admin/users/edit/{userId}', 'PUT'] as const
}

export function getPutAdminUsersEditUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users.edit>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.users.edit>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users.edit>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminUsersEditUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users.edit(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminUsersEditUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.users.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users.edit>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.users.edit>['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.users.edit>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminUsersEditUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAdminUsersDeleteUserIdMutationKey() {
  return ['admin', '/admin/users/delete/{userId}', 'DELETE'] as const
}

export function getDeleteAdminUsersDeleteUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users.delete>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.users.delete>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users.delete>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminUsersDeleteUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users.delete(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminUsersDeleteUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.users.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users.delete>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.users.delete>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.users.delete>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminUsersDeleteUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getAdminUsersQueryKey() {
  return ['admin', '/admin/users'] as const
}

export function getAdminUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersQueryKey>
  >({
    queryKey: getAdminUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminUsers<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminUsers<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdminUsersViewUserIdQueryKey(
  params: Parameters<typeof client.admin.users.view>[0],
) {
  return ['admin', '/admin/users/view/{userId}', params] as const
}

export function getAdminUsersViewUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users.view>[0],
  options?: Parameters<ReturnType<typeof client.admin.users.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersViewUserIdQueryKey>
  >({
    queryKey: getAdminUsersViewUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.users
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminUsersViewUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersViewUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminUsersViewUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminUsersViewUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersViewUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminUsersViewUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUsersTotpDeleteUserIdMutationKey() {
  return ['users', '/users/totp_delete/{userId}', 'DELETE'] as const
}

export function getDeleteUsersTotpDeleteUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.totp_delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users.totp_delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.totp_delete>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users.totp_delete>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users.totp_delete>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersTotpDeleteUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.totp_delete(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersTotpDeleteUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.totp_delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users.totp_delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.totp_delete>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users.totp_delete>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users.totp_delete>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersTotpDeleteUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAdminOrganisationsAddMutationKey() {
  return ['admin', '/admin/organisations/add', 'POST'] as const
}

export function getPostAdminOrganisationsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.organisations.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.organisations.add.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.organisations.add.post>[0]
      options?: Parameters<typeof client.admin.organisations.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrganisationsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.organisations.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminOrganisationsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.organisations.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.organisations.add.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.organisations.add.post>[0]
          options?: Parameters<typeof client.admin.organisations.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminOrganisationsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAdminOrganisationsEditOrganisationIdMutationKey() {
  return ['admin', '/admin/organisations/edit/{organisationId}', 'PUT'] as const
}

export function getPutAdminOrganisationsEditOrganisationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.organisations.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.organisations.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.organisations.edit>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.organisations.edit>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.organisations.edit>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminOrganisationsEditOrganisationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.organisations.edit(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminOrganisationsEditOrganisationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.organisations.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.organisations.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.organisations.edit>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.organisations.edit>['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.organisations.edit>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminOrganisationsEditOrganisationIdMutationOptions<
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

export function getDeleteAdminOrganisationsDeleteOrganisationIdMutationKey() {
  return ['admin', '/admin/organisations/delete/{organisationId}', 'DELETE'] as const
}

export function getDeleteAdminOrganisationsDeleteOrganisationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.organisations.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.organisations.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.organisations.delete>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.organisations.delete>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.organisations.delete>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminOrganisationsDeleteOrganisationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.organisations.delete(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminOrganisationsDeleteOrganisationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.organisations.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.organisations.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.organisations.delete>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.organisations.delete>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.organisations.delete>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminOrganisationsDeleteOrganisationIdMutationOptions<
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

export function getPostAdminLogsMutationKey() {
  return ['admin', '/admin/logs', 'POST'] as const
}

export function getPostAdminLogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.logs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.logs.post>[0]
      options?: Parameters<typeof client.admin.logs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.logs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.logs.post>[0]
          options?: Parameters<typeof client.admin.logs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminLogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganisationsQueryKey() {
  return ['organisations', '/organisations'] as const
}

export function getOrganisationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(options?: Parameters<typeof client.organisations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsQueryKey>
  >({
    queryKey: getOrganisationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organisations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisations<
  TData = Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organisations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganisationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganisations<
  TData = Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organisations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganisationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrganisationsViewOrganisationIdQueryKey(
  params: Parameters<typeof client.organisations.view>[0],
) {
  return ['organisations', '/organisations/view/{organisationId}', params] as const
}

export function getOrganisationsViewOrganisationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations.view>[0],
  options?: Parameters<ReturnType<typeof client.organisations.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganisationsViewOrganisationIdQueryKey>
  >({
    queryKey: getOrganisationsViewOrganisationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organisations
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganisationsViewOrganisationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsViewOrganisationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganisationsViewOrganisationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganisationsViewOrganisationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organisations.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organisations.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganisationsViewOrganisationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganisationsViewOrganisationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostServersAddMutationKey() {
  return ['servers', '/servers/add', 'POST'] as const
}

export function getPostServersAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.servers.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.servers.add.post>[0]
      options?: Parameters<typeof client.servers.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.servers.add.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.servers.add.post>[0]
          options?: Parameters<typeof client.servers.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutServersEditServerIdMutationKey() {
  return ['servers', '/servers/edit/{serverId}', 'PUT'] as const
}

export function getPutServersEditServerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers.edit>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.servers.edit>['put']>[0]
      options?: Parameters<ReturnType<typeof client.servers.edit>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServersEditServerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.edit(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServersEditServerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers.edit>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.servers.edit>['put']>[0]
          options?: Parameters<ReturnType<typeof client.servers.edit>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutServersEditServerIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostServersDeleteServerIdMutationKey() {
  return ['servers', '/servers/delete/{serverId}', 'POST'] as const
}

export function getPostServersDeleteServerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.delete>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers.delete>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.servers.delete>['post']>[0]
      options?: Parameters<ReturnType<typeof client.servers.delete>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersDeleteServerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.delete(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersDeleteServerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.delete>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers.delete>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.servers.delete>['post']>[0]
          options?: Parameters<ReturnType<typeof client.servers.delete>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersDeleteServerIdMutationOptions<TError, TOnMutateResult>(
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

export function getServersQueryKey() {
  return ['servers', '/servers'] as const
}

export function getServersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.get>>['error'], null>,
>(options?: Parameters<typeof client.servers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServersQueryKey>
  >({
    queryKey: getServersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.servers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServers<
  TData = Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServers<
  TData = Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServersPullServerIdPullTechniqueQueryKey(
  params: Parameters<typeof client.servers.pull>[0],
  params2: Parameters<ReturnType<typeof client.servers.pull>>[0],
) {
  return ['servers', '/servers/pull/{serverId}/{pullTechnique}', params, params2] as const
}

export function getServersPullServerIdPullTechniqueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.pull>[0],
  params2: Parameters<ReturnType<typeof client.servers.pull>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.servers.pull>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersPullServerIdPullTechniqueQueryKey>
  >({
    queryKey: getServersPullServerIdPullTechniqueQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.servers
        .pull(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServersPullServerIdPullTechnique<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.pull>[0],
  params2: Parameters<ReturnType<typeof client.servers.pull>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersPullServerIdPullTechniqueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.servers.pull>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServersPullServerIdPullTechniqueQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServersPullServerIdPullTechnique<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.pull>[0],
  params2: Parameters<ReturnType<typeof client.servers.pull>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.pull>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersPullServerIdPullTechniqueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.servers.pull>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServersPullServerIdPullTechniqueQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getServersPushServerIdPushTechniqueQueryKey(
  params: Parameters<typeof client.servers.push>[0],
  params2: Parameters<ReturnType<typeof client.servers.push>>[0],
) {
  return ['servers', '/servers/push/{serverId}/{pushTechnique}', params, params2] as const
}

export function getServersPushServerIdPushTechniqueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.push>[0],
  params2: Parameters<ReturnType<typeof client.servers.push>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.servers.push>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersPushServerIdPushTechniqueQueryKey>
  >({
    queryKey: getServersPushServerIdPushTechniqueQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.servers
        .push(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServersPushServerIdPushTechnique<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.push>[0],
  params2: Parameters<ReturnType<typeof client.servers.push>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersPushServerIdPushTechniqueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.servers.push>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServersPushServerIdPushTechniqueQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServersPushServerIdPushTechnique<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.push>[0],
  params2: Parameters<ReturnType<typeof client.servers.push>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers.push>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersPushServerIdPushTechniqueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.servers.push>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServersPushServerIdPushTechniqueQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getServersGetVersionQueryKey() {
  return ['servers', '/servers/getVersion'] as const
}

export function getServersGetVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.getVersion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getVersion.get>>['error'], null>,
>(options?: Parameters<typeof client.servers.getVersion.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.servers.getVersion.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServersGetVersionQueryKey>
  >({
    queryKey: getServersGetVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.servers.getVersion.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServersGetVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.getVersion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getVersion.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.servers.getVersion.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServersGetVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.getVersion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServersGetVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServersGetVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.getVersion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getVersion.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.servers.getVersion.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServersGetVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.getVersion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServersGetVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServersGetPyMISPVersionQueryKey() {
  return ['servers', '/servers/getPyMISPVersion'] as const
}

export function getServersGetPyMISPVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>['error'], null>,
>(options?: Parameters<typeof client.servers.getPyMISPVersion.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersGetPyMISPVersionQueryKey>
  >({
    queryKey: getServersGetPyMISPVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.servers.getPyMISPVersion.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServersGetPyMISPVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersGetPyMISPVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.getPyMISPVersion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServersGetPyMISPVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServersGetPyMISPVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.servers.getPyMISPVersion.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersGetPyMISPVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.getPyMISPVersion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServersGetPyMISPVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServersServerSettingsQueryKey() {
  return ['servers', '/servers/serverSettings'] as const
}

export function getServersServerSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.serverSettings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.serverSettings.get>>['error'], null>,
>(options?: Parameters<typeof client.servers.serverSettings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.servers.serverSettings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServersServerSettingsQueryKey>
  >({
    queryKey: getServersServerSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.servers.serverSettings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServersServerSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.serverSettings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.serverSettings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.servers.serverSettings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersServerSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.serverSettings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServersServerSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServersServerSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.serverSettings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.serverSettings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.servers.serverSettings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersServerSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.serverSettings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServersServerSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServersGetWorkersQueryKey() {
  return ['servers', '/servers/getWorkers'] as const
}

export function getServersGetWorkersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.getWorkers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getWorkers.get>>['error'], null>,
>(options?: Parameters<typeof client.servers.getWorkers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.servers.getWorkers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServersGetWorkersQueryKey>
  >({
    queryKey: getServersGetWorkersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.servers.getWorkers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServersGetWorkers<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.getWorkers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getWorkers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.servers.getWorkers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServersGetWorkersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.getWorkers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServersGetWorkersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServersGetWorkers<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.getWorkers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getWorkers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.servers.getWorkers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServersGetWorkersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.getWorkers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServersGetWorkersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostServersStartWorkerWorkerTypeMutationKey() {
  return ['servers', '/servers/startWorker/{workerType}', 'POST'] as const
}

export function getPostServersStartWorkerWorkerTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.startWorker>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers.startWorker>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers.startWorker>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.servers.startWorker>['post']>[0]
      options?: Parameters<ReturnType<typeof client.servers.startWorker>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersStartWorkerWorkerTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.startWorker(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersStartWorkerWorkerType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.startWorker>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers.startWorker>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers.startWorker>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.servers.startWorker>['post']>[0]
          options?: Parameters<ReturnType<typeof client.servers.startWorker>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersStartWorkerWorkerTypeMutationOptions<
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

export function getPostServersStopWorkerWorkerPidMutationKey() {
  return ['servers', '/servers/stopWorker/{workerPid}', 'POST'] as const
}

export function getPostServersStopWorkerWorkerPidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.stopWorker>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers.stopWorker>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers.stopWorker>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.servers.stopWorker>['post']>[0]
      options?: Parameters<ReturnType<typeof client.servers.stopWorker>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersStopWorkerWorkerPidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.stopWorker(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersStopWorkerWorkerPid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.stopWorker>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers.stopWorker>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers.stopWorker>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.servers.stopWorker>['post']>[0]
          options?: Parameters<ReturnType<typeof client.servers.stopWorker>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersStopWorkerWorkerPidMutationOptions<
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

export function getPostServersKillAllWorkersMutationKey() {
  return ['servers', '/servers/killAllWorkers', 'POST'] as const
}

export function getPostServersKillAllWorkersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.killAllWorkers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.servers.killAllWorkers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.servers.killAllWorkers.post>[0]
      options?: Parameters<typeof client.servers.killAllWorkers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersKillAllWorkersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.killAllWorkers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersKillAllWorkers<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.killAllWorkers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.servers.killAllWorkers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.servers.killAllWorkers.post>[0]
          options?: Parameters<typeof client.servers.killAllWorkers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersKillAllWorkersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostServersRestartWorkersMutationKey() {
  return ['servers', '/servers/restartWorkers', 'POST'] as const
}

export function getPostServersRestartWorkersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.restartWorkers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.servers.restartWorkers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.servers.restartWorkers.post>[0]
      options?: Parameters<typeof client.servers.restartWorkers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersRestartWorkersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.restartWorkers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersRestartWorkers<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.restartWorkers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.servers.restartWorkers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.servers.restartWorkers.post>[0]
          options?: Parameters<typeof client.servers.restartWorkers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersRestartWorkersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostServersRestartDeadWorkersMutationKey() {
  return ['servers', '/servers/restartDeadWorkers', 'POST'] as const
}

export function getPostServersRestartDeadWorkersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.servers.restartDeadWorkers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.servers.restartDeadWorkers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.servers.restartDeadWorkers.post>[0]
      options?: Parameters<typeof client.servers.restartDeadWorkers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersRestartDeadWorkersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.restartDeadWorkers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersRestartDeadWorkers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.servers.restartDeadWorkers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.servers.restartDeadWorkers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.servers.restartDeadWorkers.post>[0]
          options?: Parameters<typeof client.servers.restartDeadWorkers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersRestartDeadWorkersMutationOptions<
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

export function getPostServersUpdateMutationKey() {
  return ['servers', '/servers/update', 'POST'] as const
}

export function getPostServersUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.servers.update.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.servers.update.post>[0]
      options?: Parameters<typeof client.servers.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.servers.update.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.servers.update.post>[0]
          options?: Parameters<typeof client.servers.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostServersUpdateJSONMutationKey() {
  return ['servers', '/servers/updateJSON', 'POST'] as const
}

export function getPostServersUpdateJSONMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.updateJSON.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.servers.updateJSON.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.servers.updateJSON.post>[0]
      options?: Parameters<typeof client.servers.updateJSON.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersUpdateJSONMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.updateJSON.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersUpdateJSON<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.updateJSON.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.servers.updateJSON.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.servers.updateJSON.post>[0]
          options?: Parameters<typeof client.servers.updateJSON.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersUpdateJSONMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostServersCacheMutationKey() {
  return ['servers', '/servers/cache', 'POST'] as const
}

export function getPostServersCacheMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.cache.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.servers.cache.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.servers.cache.post>[0]
      options?: Parameters<typeof client.servers.cache.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.cache.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersCache<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.cache.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.servers.cache.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.servers.cache.post>[0]
          options?: Parameters<typeof client.servers.cache.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersCacheMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostServersCreateSyncMutationKey() {
  return ['servers', '/servers/createSync', 'POST'] as const
}

export function getPostServersCreateSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.createSync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.servers.createSync.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.servers.createSync.post>[0]
      options?: Parameters<typeof client.servers.createSync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersCreateSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.createSync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersCreateSync<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.createSync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.servers.createSync.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.servers.createSync.post>[0]
          options?: Parameters<typeof client.servers.createSync.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersCreateSyncMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getServersGetInstanceUUIDQueryKey() {
  return ['servers', '/servers/getInstanceUUID'] as const
}

export function getServersGetInstanceUUIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>['error'], null>,
>(options?: Parameters<typeof client.servers.getInstanceUUID.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersGetInstanceUUIDQueryKey>
  >({
    queryKey: getServersGetInstanceUUIDQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.servers.getInstanceUUID.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServersGetInstanceUUID<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersGetInstanceUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.getInstanceUUID.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServersGetInstanceUUIDQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServersGetInstanceUUID<
  TData = Extract<
    Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.servers.getInstanceUUID.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersGetInstanceUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.getInstanceUUID.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServersGetInstanceUUIDQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServersGetSettingSettingNameQueryKey(
  params: Parameters<typeof client.servers.getSetting>[0],
) {
  return ['servers', '/servers/getSetting/{settingName}', params] as const
}

export function getServersGetSettingSettingNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.getSetting>[0],
  options?: Parameters<ReturnType<typeof client.servers.getSetting>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersGetSettingSettingNameQueryKey>
  >({
    queryKey: getServersGetSettingSettingNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.servers
        .getSetting(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServersGetSettingSettingName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.getSetting>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersGetSettingSettingNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers.getSetting>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServersGetSettingSettingNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServersGetSettingSettingName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers.getSetting>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers.getSetting>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersGetSettingSettingNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers.getSetting>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServersGetSettingSettingNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostServersServerSettingsEditSettingNameMutationKey() {
  return ['servers', '/servers/serverSettingsEdit/{settingName}', 'POST'] as const
}

export function getPostServersServerSettingsEditSettingNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.serverSettingsEdit>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers.serverSettingsEdit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers.serverSettingsEdit>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.servers.serverSettingsEdit>['post']>[0]
      options?: Parameters<ReturnType<typeof client.servers.serverSettingsEdit>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersServerSettingsEditSettingNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.serverSettingsEdit(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersServerSettingsEditSettingName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers.serverSettingsEdit>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers.serverSettingsEdit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers.serverSettingsEdit>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.servers.serverSettingsEdit>['post']>[0]
          options?: Parameters<ReturnType<typeof client.servers.serverSettingsEdit>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersServerSettingsEditSettingNameMutationOptions<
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

export function getPostServersImportMutationKey() {
  return ['servers', '/servers/import', 'POST'] as const
}

export function getPostServersImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.servers.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.servers.import.post>[0]
      options?: Parameters<typeof client.servers.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersImport<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.servers.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.servers.import.post>[0]
          options?: Parameters<typeof client.servers.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSharingGroupsAddMutationKey() {
  return ['sharing_groups', '/sharing_groups/add', 'POST'] as const
}

export function getPostSharingGroupsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sharing_groups.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sharing_groups.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sharing_groups.add.post>[0]
      options?: Parameters<typeof client.sharing_groups.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharingGroupsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sharing_groups.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSharingGroupsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.sharing_groups.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sharing_groups.add.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.sharing_groups.add.post>[0]
          options?: Parameters<typeof client.sharing_groups.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSharingGroupsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSharingGroupsEditSharingGroupIdMutationKey() {
  return ['sharing_groups', '/sharing_groups/edit/{sharingGroupId}', 'POST'] as const
}

export function getPostSharingGroupsEditSharingGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.edit>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sharing_groups.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sharing_groups.edit>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sharing_groups.edit>['post']>[0]
      options?: Parameters<ReturnType<typeof client.sharing_groups.edit>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharingGroupsEditSharingGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sharing_groups.edit(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSharingGroupsEditSharingGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.edit>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_groups.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sharing_groups.edit>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sharing_groups.edit>['post']>[0]
          options?: Parameters<ReturnType<typeof client.sharing_groups.edit>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSharingGroupsEditSharingGroupIdMutationOptions<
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

export function getDeleteSharingGroupsDeleteSharingGroupIdMutationKey() {
  return ['sharing_groups', '/sharing_groups/delete/{sharingGroupId}', 'DELETE'] as const
}

export function getDeleteSharingGroupsDeleteSharingGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sharing_groups.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sharing_groups.delete>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sharing_groups.delete>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sharing_groups.delete>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSharingGroupsDeleteSharingGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sharing_groups.delete(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSharingGroupsDeleteSharingGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_groups.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sharing_groups.delete>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sharing_groups.delete>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sharing_groups.delete>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSharingGroupsDeleteSharingGroupIdMutationOptions<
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

export function getSharingGroupsQueryKey() {
  return ['sharing_groups', '/sharing_groups'] as const
}

export function getSharingGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sharing_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sharing_groups.get>>['error'], null>,
>(options?: Parameters<typeof client.sharing_groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sharing_groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharingGroupsQueryKey>
  >({
    queryKey: getSharingGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sharing_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharingGroups<
  TData = Extract<Awaited<ReturnType<typeof client.sharing_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sharing_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sharing_groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sharing_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharingGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharingGroups<
  TData = Extract<Awaited<ReturnType<typeof client.sharing_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sharing_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sharing_groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sharing_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharingGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharingGroupsViewSharingGroupIdQueryKey(
  params: Parameters<typeof client.sharing_groups.view>[0],
) {
  return ['sharing_groups', '/sharing_groups/view/{sharingGroupId}', params] as const
}

export function getSharingGroupsViewSharingGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_groups.view>[0],
  options?: Parameters<ReturnType<typeof client.sharing_groups.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharingGroupsViewSharingGroupIdQueryKey>
  >({
    queryKey: getSharingGroupsViewSharingGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sharing_groups
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSharingGroupsViewSharingGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_groups.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharingGroupsViewSharingGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sharing_groups.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharingGroupsViewSharingGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharingGroupsViewSharingGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_groups.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sharing_groups.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharingGroupsViewSharingGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sharing_groups.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharingGroupsViewSharingGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSharingGroupsAddOrgSharingGroupIdOrganisationIdMutationKey() {
  return [
    'sharing_groups',
    '/sharing_groups/addOrg/{sharingGroupId}/{organisationId}',
    'POST',
  ] as const
}

export function getPostSharingGroupsAddOrgSharingGroupIdOrganisationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_groups.addOrg>[0],
  params2: Parameters<ReturnType<typeof client.sharing_groups.addOrg>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharingGroupsAddOrgSharingGroupIdOrganisationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sharing_groups
        .addOrg(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSharingGroupsAddOrgSharingGroupIdOrganisationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_groups.addOrg>[0],
  params2: Parameters<ReturnType<typeof client.sharing_groups.addOrg>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sharing_groups.addOrg>>['post']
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
  const mutationDefaults = getPostSharingGroupsAddOrgSharingGroupIdOrganisationIdMutationOptions<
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

export function getPostSharingGroupsRemoveOrgSharingGroupIdOrganisationIdMutationKey() {
  return [
    'sharing_groups',
    '/sharing_groups/removeOrg/{sharingGroupId}/{organisationId}',
    'POST',
  ] as const
}

export function getPostSharingGroupsRemoveOrgSharingGroupIdOrganisationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_groups.removeOrg>[0],
  params2: Parameters<ReturnType<typeof client.sharing_groups.removeOrg>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharingGroupsRemoveOrgSharingGroupIdOrganisationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sharing_groups
        .removeOrg(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSharingGroupsRemoveOrgSharingGroupIdOrganisationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_groups.removeOrg>[0],
  params2: Parameters<ReturnType<typeof client.sharing_groups.removeOrg>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sharing_groups.removeOrg>>['post']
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
  const mutationDefaults = getPostSharingGroupsRemoveOrgSharingGroupIdOrganisationIdMutationOptions<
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

export function getPostSharingGroupsAddServerSharingGroupIdServerIdMutationKey() {
  return [
    'sharing_groups',
    '/sharing_groups/addServer/{sharingGroupId}/{serverId}',
    'POST',
  ] as const
}

export function getPostSharingGroupsAddServerSharingGroupIdServerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_groups.addServer>[0],
  params2: Parameters<ReturnType<typeof client.sharing_groups.addServer>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharingGroupsAddServerSharingGroupIdServerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sharing_groups
        .addServer(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSharingGroupsAddServerSharingGroupIdServerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_groups.addServer>[0],
  params2: Parameters<ReturnType<typeof client.sharing_groups.addServer>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sharing_groups.addServer>>['post']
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
  const mutationDefaults = getPostSharingGroupsAddServerSharingGroupIdServerIdMutationOptions<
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

export function getPostSharingGroupsRemoveServerSharingGroupServerIdServerIdMutationKey() {
  return [
    'sharing_groups',
    '/sharing_groups/removeServer/{sharingGroupServerId}/{serverId}',
    'POST',
  ] as const
}

export function getPostSharingGroupsRemoveServerSharingGroupServerIdServerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_groups.removeServer>[0],
  params2: Parameters<ReturnType<typeof client.sharing_groups.removeServer>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharingGroupsRemoveServerSharingGroupServerIdServerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sharing_groups
        .removeServer(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSharingGroupsRemoveServerSharingGroupServerIdServerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_groups.removeServer>[0],
  params2: Parameters<ReturnType<typeof client.sharing_groups.removeServer>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sharing_groups.removeServer>>['post']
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
    getPostSharingGroupsRemoveServerSharingGroupServerIdServerIdMutationOptions<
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

export function getPostSharingGroupBlueprintsAddMutationKey() {
  return ['sharing_group_blueprints', '/sharing_group_blueprints/add', 'POST'] as const
}

export function getPostSharingGroupBlueprintsAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sharing_group_blueprints.add.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sharing_group_blueprints.add.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sharing_group_blueprints.add.post>[0]
      options?: Parameters<typeof client.sharing_group_blueprints.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharingGroupBlueprintsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sharing_group_blueprints.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSharingGroupBlueprintsAdd<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sharing_group_blueprints.add.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sharing_group_blueprints.add.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.sharing_group_blueprints.add.post>[0]
          options?: Parameters<typeof client.sharing_group_blueprints.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSharingGroupBlueprintsAddMutationOptions<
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

export function getDeleteSharingGroupBlueprintsDeleteSharingGroupBlueprintIdMutationKey() {
  return [
    'sharing_group_blueprints',
    '/sharing_group_blueprints/delete/{sharingGroupBlueprintId}',
    'DELETE',
  ] as const
}

export function getDeleteSharingGroupBlueprintsDeleteSharingGroupBlueprintIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sharing_group_blueprints.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSharingGroupBlueprintsDeleteSharingGroupBlueprintIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sharing_group_blueprints
        .delete(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_group_blueprints.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.delete>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.sharing_group_blueprints.delete>['delete']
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
    getDeleteSharingGroupBlueprintsDeleteSharingGroupBlueprintIdMutationOptions<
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

export function getPostSharingGroupBlueprintsDetachSharingGroupBlueprintIdMutationKey() {
  return [
    'sharing_group_blueprints',
    '/sharing_group_blueprints/detach/{sharingGroupBlueprintId}',
    'POST',
  ] as const
}

export function getPostSharingGroupBlueprintsDetachSharingGroupBlueprintIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sharing_group_blueprints.detach>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>[0]
      options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharingGroupBlueprintsDetachSharingGroupBlueprintIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sharing_group_blueprints
        .detach(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSharingGroupBlueprintsDetachSharingGroupBlueprintId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_group_blueprints.detach>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>[0]
          options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.detach>['post']>[1]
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
    getPostSharingGroupBlueprintsDetachSharingGroupBlueprintIdMutationOptions<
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

export function getPostSharingGroupBlueprintsEditSharingGroupBlueprintIdMutationKey() {
  return [
    'sharing_group_blueprints',
    '/sharing_group_blueprints/edit/{sharingGroupBlueprintId}',
    'POST',
  ] as const
}

export function getPostSharingGroupBlueprintsEditSharingGroupBlueprintIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sharing_group_blueprints.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>[0]
      options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharingGroupBlueprintsEditSharingGroupBlueprintIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sharing_group_blueprints.edit(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSharingGroupBlueprintsEditSharingGroupBlueprintId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_group_blueprints.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>[0]
          options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.edit>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSharingGroupBlueprintsEditSharingGroupBlueprintIdMutationOptions<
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

export function getPostSharingGroupBlueprintsExecuteSharingGroupBlueprintIdMutationKey() {
  return [
    'sharing_group_blueprints',
    '/sharing_group_blueprints/execute/{sharingGroupBlueprintId}',
    'POST',
  ] as const
}

export function getPostSharingGroupBlueprintsExecuteSharingGroupBlueprintIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sharing_group_blueprints.execute>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>[0]
      options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharingGroupBlueprintsExecuteSharingGroupBlueprintIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sharing_group_blueprints
        .execute(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSharingGroupBlueprintsExecuteSharingGroupBlueprintId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sharing_group_blueprints.execute>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sharing_group_blueprints.execute>['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.sharing_group_blueprints.execute>['post']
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
    getPostSharingGroupBlueprintsExecuteSharingGroupBlueprintIdMutationOptions<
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

export function getSharingGroupBlueprintsIndexQueryKey() {
  return ['sharing_group_blueprints', '/sharing_group_blueprints/index'] as const
}

export function getSharingGroupBlueprintsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.sharing_group_blueprints.index.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharingGroupBlueprintsIndexQueryKey>
  >({
    queryKey: getSharingGroupBlueprintsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sharing_group_blueprints.index.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharingGroupBlueprintsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharingGroupBlueprintsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sharing_group_blueprints.index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharingGroupBlueprintsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharingGroupBlueprintsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sharing_group_blueprints.index.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharingGroupBlueprintsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sharing_group_blueprints.index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharingGroupBlueprintsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharingGroupBlueprintsViewSharingGroupBlueprintIdQueryKey(
  params: Parameters<typeof client.sharing_group_blueprints.view>[0],
) {
  return [
    'sharing_group_blueprints',
    '/sharing_group_blueprints/view/{sharingGroupBlueprintId}',
    params,
  ] as const
}

export function getSharingGroupBlueprintsViewSharingGroupBlueprintIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.view>[0],
  options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharingGroupBlueprintsViewSharingGroupBlueprintIdQueryKey>
  >({
    queryKey: getSharingGroupBlueprintsViewSharingGroupBlueprintIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sharing_group_blueprints
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSharingGroupBlueprintsViewSharingGroupBlueprintId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharingGroupBlueprintsViewSharingGroupBlueprintIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharingGroupBlueprintsViewSharingGroupBlueprintIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharingGroupBlueprintsViewSharingGroupBlueprintId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharingGroupBlueprintsViewSharingGroupBlueprintIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharingGroupBlueprintsViewSharingGroupBlueprintIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdQueryKey(
  params: Parameters<typeof client.sharing_group_blueprints.viewOrgs>[0],
) {
  return [
    'sharing_group_blueprints',
    '/sharing_group_blueprints/viewOrgs/{sharingGroupBlueprintId}',
    params,
  ] as const
}

export function getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.viewOrgs>[0],
  options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdQueryKey>
  >({
    queryKey: getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sharing_group_blueprints
        .viewOrgs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSharingGroupBlueprintsViewOrgsSharingGroupBlueprintId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.viewOrgs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharingGroupBlueprintsViewOrgsSharingGroupBlueprintId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sharing_group_blueprints.viewOrgs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sharing_group_blueprints.viewOrgs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFeedsQueryKey() {
  return ['feeds', '/feeds'] as const
}

export function getFeedsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(options?: Parameters<typeof client.feeds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeedsQueryKey>
  >({
    queryKey: getFeedsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.feeds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFeeds<
  TData = Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeeds<
  TData = Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFeedsViewFeedIdQueryKey(params: Parameters<typeof client.feeds.view>[0]) {
  return ['feeds', '/feeds/view/{feedId}', params] as const
}

export function getFeedsViewFeedIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds.view>[0],
  options?: Parameters<ReturnType<typeof client.feeds.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFeedsViewFeedIdQueryKey>
  >({
    queryKey: getFeedsViewFeedIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.feeds
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFeedsViewFeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedsViewFeedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feeds.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedsViewFeedIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeedsViewFeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.feeds.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedsViewFeedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feeds.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedsViewFeedIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFeedsAddMutationKey() {
  return ['feeds', '/feeds/add', 'POST'] as const
}

export function getPostFeedsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.feeds.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.feeds.add.post>[0]
      options?: Parameters<typeof client.feeds.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeedsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.feeds.add.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.feeds.add.post>[0]
          options?: Parameters<typeof client.feeds.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFeedsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutFeedsEditFeedIdMutationKey() {
  return ['feeds', '/feeds/edit/{feedId}', 'PUT'] as const
}

export function getPutFeedsEditFeedIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds.edit>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.feeds.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.feeds.edit>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.feeds.edit>['put']>[0]
      options?: Parameters<ReturnType<typeof client.feeds.edit>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFeedsEditFeedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds.edit(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFeedsEditFeedId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds.edit>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.feeds.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.feeds.edit>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.feeds.edit>['put']>[0]
          options?: Parameters<ReturnType<typeof client.feeds.edit>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFeedsEditFeedIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFeedsEnableFeedIdMutationKey() {
  return ['feeds', '/feeds/enable/{feedId}', 'POST'] as const
}

export function getPostFeedsEnableFeedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds.enable>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.feeds.enable>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.feeds.enable>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.feeds.enable>['post']>[0]
      options?: Parameters<ReturnType<typeof client.feeds.enable>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedsEnableFeedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds.enable(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeedsEnableFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds.enable>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.feeds.enable>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.feeds.enable>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.feeds.enable>['post']>[0]
          options?: Parameters<ReturnType<typeof client.feeds.enable>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFeedsEnableFeedIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFeedsDisableFeedIdMutationKey() {
  return ['feeds', '/feeds/disable/{feedId}', 'POST'] as const
}

export function getPostFeedsDisableFeedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds.disable>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.feeds.disable>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.feeds.disable>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.feeds.disable>['post']>[0]
      options?: Parameters<ReturnType<typeof client.feeds.disable>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedsDisableFeedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds.disable(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeedsDisableFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds.disable>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.feeds.disable>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.feeds.disable>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.feeds.disable>['post']>[0]
          options?: Parameters<ReturnType<typeof client.feeds.disable>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFeedsDisableFeedIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFeedsCacheFeedsCacheFeedsScopeMutationKey() {
  return ['feeds', '/feeds/cacheFeeds/{cacheFeedsScope}', 'POST'] as const
}

export function getPostFeedsCacheFeedsCacheFeedsScopeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds.cacheFeeds>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.feeds.cacheFeeds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.feeds.cacheFeeds>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.feeds.cacheFeeds>['post']>[0]
      options?: Parameters<ReturnType<typeof client.feeds.cacheFeeds>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedsCacheFeedsCacheFeedsScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds.cacheFeeds(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeedsCacheFeedsCacheFeedsScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds.cacheFeeds>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.feeds.cacheFeeds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.feeds.cacheFeeds>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.feeds.cacheFeeds>['post']>[0]
          options?: Parameters<ReturnType<typeof client.feeds.cacheFeeds>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFeedsCacheFeedsCacheFeedsScopeMutationOptions<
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

export function getPostFeedsFetchFromFeedFeedIdMutationKey() {
  return ['feeds', '/feeds/fetchFromFeed/{feedId}', 'POST'] as const
}

export function getPostFeedsFetchFromFeedFeedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds.fetchFromFeed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.feeds.fetchFromFeed>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.feeds.fetchFromFeed>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.feeds.fetchFromFeed>['post']>[0]
      options?: Parameters<ReturnType<typeof client.feeds.fetchFromFeed>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedsFetchFromFeedFeedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds.fetchFromFeed(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeedsFetchFromFeedFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.feeds.fetchFromFeed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.feeds.fetchFromFeed>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.feeds.fetchFromFeed>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.feeds.fetchFromFeed>['post']>[0]
          options?: Parameters<ReturnType<typeof client.feeds.fetchFromFeed>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFeedsFetchFromFeedFeedIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostFeedsFetchFromAllFeedsMutationKey() {
  return ['feeds', '/feeds/fetchFromAllFeeds', 'POST'] as const
}

export function getPostFeedsFetchFromAllFeedsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.fetchFromAllFeeds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.feeds.fetchFromAllFeeds.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.feeds.fetchFromAllFeeds.post>[0]
      options?: Parameters<typeof client.feeds.fetchFromAllFeeds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedsFetchFromAllFeedsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds.fetchFromAllFeeds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeedsFetchFromAllFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.fetchFromAllFeeds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.feeds.fetchFromAllFeeds.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.feeds.fetchFromAllFeeds.post>[0]
          options?: Parameters<typeof client.feeds.fetchFromAllFeeds.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFeedsFetchFromAllFeedsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWarninglistsQueryKey() {
  return ['warninglists', '/warninglists'] as const
}

export function getWarninglistsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.warninglists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.get>>['error'], null>,
>(options?: Parameters<typeof client.warninglists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.warninglists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWarninglistsQueryKey>
  >({
    queryKey: getWarninglistsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.warninglists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWarninglists<
  TData = Extract<Awaited<ReturnType<typeof client.warninglists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.warninglists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWarninglistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.warninglists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWarninglistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWarninglists<
  TData = Extract<Awaited<ReturnType<typeof client.warninglists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.warninglists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWarninglistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.warninglists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWarninglistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWarninglistsMutationKey() {
  return ['warninglists', '/warninglists', 'POST'] as const
}

export function getPostWarninglistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.warninglists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.warninglists.post>[0]
      options?: Parameters<typeof client.warninglists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWarninglistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.warninglists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWarninglists<
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.warninglists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.warninglists.post>[0]
          options?: Parameters<typeof client.warninglists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWarninglistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWarninglistsToggleEnableMutationKey() {
  return ['warninglists', '/warninglists/toggleEnable', 'POST'] as const
}

export function getPostWarninglistsToggleEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.warninglists.toggleEnable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.warninglists.toggleEnable.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.warninglists.toggleEnable.post>[0]
      options?: Parameters<typeof client.warninglists.toggleEnable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWarninglistsToggleEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.warninglists.toggleEnable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWarninglistsToggleEnable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.warninglists.toggleEnable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.warninglists.toggleEnable.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.warninglists.toggleEnable.post>[0]
          options?: Parameters<typeof client.warninglists.toggleEnable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWarninglistsToggleEnableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWarninglistsViewWarninglistIdQueryKey(
  params: Parameters<typeof client.warninglists.view>[0],
) {
  return ['warninglists', '/warninglists/view/{warninglistId}', params] as const
}

export function getWarninglistsViewWarninglistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.warninglists.view>[0],
  options?: Parameters<ReturnType<typeof client.warninglists.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWarninglistsViewWarninglistIdQueryKey>
  >({
    queryKey: getWarninglistsViewWarninglistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.warninglists
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWarninglistsViewWarninglistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.warninglists.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWarninglistsViewWarninglistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.warninglists.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWarninglistsViewWarninglistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWarninglistsViewWarninglistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.warninglists.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.warninglists.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWarninglistsViewWarninglistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.warninglists.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWarninglistsViewWarninglistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWarninglistsCheckValueMutationKey() {
  return ['warninglists', '/warninglists/checkValue', 'POST'] as const
}

export function getPostWarninglistsCheckValueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.checkValue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.warninglists.checkValue.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.warninglists.checkValue.post>[0]
      options?: Parameters<typeof client.warninglists.checkValue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWarninglistsCheckValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.warninglists.checkValue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWarninglistsCheckValue<
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.checkValue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.warninglists.checkValue.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.warninglists.checkValue.post>[0]
          options?: Parameters<typeof client.warninglists.checkValue.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWarninglistsCheckValueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWarninglistsUpdateMutationKey() {
  return ['warninglists', '/warninglists/update', 'POST'] as const
}

export function getPostWarninglistsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.warninglists.update.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.warninglists.update.post>[0]
      options?: Parameters<typeof client.warninglists.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWarninglistsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.warninglists.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWarninglistsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.warninglists.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.warninglists.update.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.warninglists.update.post>[0]
          options?: Parameters<typeof client.warninglists.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWarninglistsUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNoticelistsQueryKey() {
  return ['noticelists', '/noticelists'] as const
}

export function getNoticelistsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.noticelists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.noticelists.get>>['error'], null>,
>(options?: Parameters<typeof client.noticelists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.noticelists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNoticelistsQueryKey>
  >({
    queryKey: getNoticelistsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.noticelists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNoticelists<
  TData = Extract<Awaited<ReturnType<typeof client.noticelists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.noticelists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.noticelists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNoticelistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.noticelists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNoticelistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNoticelists<
  TData = Extract<Awaited<ReturnType<typeof client.noticelists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.noticelists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.noticelists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNoticelistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.noticelists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNoticelistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNoticelistsViewNoticelistIdQueryKey(
  params: Parameters<typeof client.noticelists.view>[0],
) {
  return ['noticelists', '/noticelists/view/{noticelistId}', params] as const
}

export function getNoticelistsViewNoticelistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.noticelists.view>[0],
  options?: Parameters<ReturnType<typeof client.noticelists.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNoticelistsViewNoticelistIdQueryKey>
  >({
    queryKey: getNoticelistsViewNoticelistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.noticelists
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNoticelistsViewNoticelistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.noticelists.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNoticelistsViewNoticelistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.noticelists.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNoticelistsViewNoticelistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNoticelistsViewNoticelistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.noticelists.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.noticelists.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNoticelistsViewNoticelistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.noticelists.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNoticelistsViewNoticelistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNoticelistsToggleEnableNoticelistIdMutationKey() {
  return ['noticelists', '/noticelists/toggleEnable/{noticelistId}', 'POST'] as const
}

export function getPostNoticelistsToggleEnableNoticelistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.noticelists.toggleEnable>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.noticelists.toggleEnable>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.noticelists.toggleEnable>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.noticelists.toggleEnable>['post']>[0]
      options?: Parameters<ReturnType<typeof client.noticelists.toggleEnable>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNoticelistsToggleEnableNoticelistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.noticelists.toggleEnable(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNoticelistsToggleEnableNoticelistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.noticelists.toggleEnable>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.noticelists.toggleEnable>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.noticelists.toggleEnable>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.noticelists.toggleEnable>['post']>[0]
          options?: Parameters<ReturnType<typeof client.noticelists.toggleEnable>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNoticelistsToggleEnableNoticelistIdMutationOptions<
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

export function getPostNoticelistsUpdateMutationKey() {
  return ['noticelists', '/noticelists/update', 'POST'] as const
}

export function getPostNoticelistsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.noticelists.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.noticelists.update.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.noticelists.update.post>[0]
      options?: Parameters<typeof client.noticelists.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNoticelistsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.noticelists.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNoticelistsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.noticelists.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.noticelists.update.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.noticelists.update.post>[0]
          options?: Parameters<typeof client.noticelists.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNoticelistsUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostObjectsRestsearchMutationKey() {
  return ['objects', '/objects/restsearch', 'POST'] as const
}

export function getPostObjectsRestsearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.restsearch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.objects.restsearch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.objects.restsearch.post>[0]
      options?: Parameters<typeof client.objects.restsearch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsRestsearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.restsearch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostObjectsRestsearch<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.restsearch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.objects.restsearch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.objects.restsearch.post>[0]
          options?: Parameters<typeof client.objects.restsearch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostObjectsRestsearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostObjectsAddEventIdObjectTemplateIdMutationKey() {
  return ['objects', '/objects/add/{eventId}/{objectTemplateId}', 'POST'] as const
}

export function getPostObjectsAddEventIdObjectTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.add>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.objects.add>[0],
  params2: Parameters<ReturnType<typeof client.objects.add>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.add>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.objects.add>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.objects.add>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsAddEventIdObjectTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.add(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostObjectsAddEventIdObjectTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.add>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.objects.add>[0],
  params2: Parameters<ReturnType<typeof client.objects.add>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.add>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.objects.add>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.objects.add>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostObjectsAddEventIdObjectTemplateIdMutationOptions<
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

export function getObjectsViewObjectIdQueryKey(params: Parameters<typeof client.objects.view>[0]) {
  return ['objects', '/objects/view/{objectId}', params] as const
}

export function getObjectsViewObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects.view>[0],
  options?: Parameters<ReturnType<typeof client.objects.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getObjectsViewObjectIdQueryKey>
  >({
    queryKey: getObjectsViewObjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.objects
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useObjectsViewObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsViewObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.objects.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getObjectsViewObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseObjectsViewObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsViewObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.objects.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getObjectsViewObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteObjectsDeleteObjectIdHardDeleteMutationKey() {
  return ['objects', '/objects/delete/{objectId}/{hardDelete}', 'DELETE'] as const
}

export function getDeleteObjectsDeleteObjectIdHardDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.objects.delete>[0],
  params2: Parameters<ReturnType<typeof client.objects.delete>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteObjectsDeleteObjectIdHardDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.delete(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteObjectsDeleteObjectIdHardDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.objects.delete>[0],
  params2: Parameters<ReturnType<typeof client.objects.delete>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.objects.delete>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteObjectsDeleteObjectIdHardDeleteMutationOptions<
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

export function getSightingsIndexEventIdQueryKey(
  params: Parameters<typeof client.sightings.index>[0],
) {
  return ['sightings', '/sightings/index/{eventId}', params] as const
}

export function getSightingsIndexEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sightings.index>[0],
  options?: Parameters<ReturnType<typeof client.sightings.index>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSightingsIndexEventIdQueryKey>
  >({
    queryKey: getSightingsIndexEventIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sightings
        .index(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSightingsIndexEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sightings.index>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSightingsIndexEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sightings.index>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSightingsIndexEventIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSightingsIndexEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sightings.index>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sightings.index>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSightingsIndexEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sightings.index>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSightingsIndexEventIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSightingsAddMutationKey() {
  return ['sightings', '/sightings/add', 'POST'] as const
}

export function getPostSightingsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sightings.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sightings.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sightings.add.post>[0]
      options?: Parameters<typeof client.sightings.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSightingsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sightings.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSightingsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.sightings.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sightings.add.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sightings.add.post>[0]
          options?: Parameters<typeof client.sightings.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSightingsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSightingsAddAttributeIdMutationKey() {
  return ['sightings', '/sightings/add/{attributeId}', 'POST'] as const
}

export function getPostSightingsAddAttributeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sightings.add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sightings.add>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sightings.add>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sightings.add>['post']>[0]
      options?: Parameters<ReturnType<typeof client.sightings.add>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSightingsAddAttributeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sightings.add(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSightingsAddAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sightings.add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sightings.add>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sightings.add>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sightings.add>['post']>[0]
          options?: Parameters<ReturnType<typeof client.sightings.add>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSightingsAddAttributeIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostSightingsDeleteSightingIdMutationKey() {
  return ['sightings', '/sightings/delete/{sightingId}', 'POST'] as const
}

export function getPostSightingsDeleteSightingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sightings.delete>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sightings.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sightings.delete>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sightings.delete>['post']>[0]
      options?: Parameters<ReturnType<typeof client.sightings.delete>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSightingsDeleteSightingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sightings.delete(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSightingsDeleteSightingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sightings.delete>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sightings.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sightings.delete>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sightings.delete>['post']>[0]
          options?: Parameters<ReturnType<typeof client.sightings.delete>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSightingsDeleteSightingIdMutationOptions<TError, TOnMutateResult>(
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

export function getTagsQueryKey() {
  return ['tags', '/tags'] as const
}

export function getTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsQueryKey>
  >({
    queryKey: getTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsViewTagIdQueryKey(params: Parameters<typeof client.tags.view>[0]) {
  return ['tags', '/tags/view/{tagId}', params] as const
}

export function getTagsViewTagIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags.view>[0],
  options?: Parameters<ReturnType<typeof client.tags.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsViewTagIdQueryKey>
  >({
    queryKey: getTagsViewTagIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsViewTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsViewTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsViewTagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsViewTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsViewTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsViewTagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsAddMutationKey() {
  return ['tags', '/tags/add', 'POST'] as const
}

export function getPostTagsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.add.post>[0]
      options?: Parameters<typeof client.tags.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tags.add.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tags.add.post>[0]
          options?: Parameters<typeof client.tags.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTagsDeleteTagIdMutationKey() {
  return ['tags', '/tags/delete/{tagId}', 'POST'] as const
}

export function getPostTagsDeleteTagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags.delete>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags.delete>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags.delete>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags.delete>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsDeleteTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.delete(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsDeleteTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags.delete>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags.delete>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tags.delete>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags.delete>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsDeleteTagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTagsEditTagIdMutationKey() {
  return ['tags', '/tags/edit/{tagId}', 'POST'] as const
}

export function getPostTagsEditTagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags.edit>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags.edit>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags.edit>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags.edit>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsEditTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.edit(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsEditTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags.edit>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags.edit>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags.edit>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags.edit>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsEditTagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsSearchTagSearchTermQueryKey(
  params: Parameters<typeof client.tags.search>[0],
) {
  return ['tags', '/tags/search/{tagSearchTerm}', params] as const
}

export function getTagsSearchTagSearchTermQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags.search>[0],
  options?: Parameters<ReturnType<typeof client.tags.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsSearchTagSearchTermQueryKey>
  >({
    queryKey: getTagsSearchTagSearchTermQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsSearchTagSearchTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsSearchTagSearchTermQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagsSearchTagSearchTermQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagsSearchTagSearchTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsSearchTagSearchTermQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagsSearchTagSearchTermQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAuthKeysQueryKey() {
  return ['auth_keys', '/auth_keys'] as const
}

export function getAuthKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth_keys.get>>['error'], null>,
>(options?: Parameters<typeof client.auth_keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth_keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthKeysQueryKey>
  >({
    queryKey: getAuthKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthKeys<
  TData = Extract<Awaited<ReturnType<typeof client.auth_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth_keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth_keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthKeys<
  TData = Extract<Awaited<ReturnType<typeof client.auth_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth_keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth_keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthKeysMutationKey() {
  return ['auth_keys', '/auth_keys', 'POST'] as const
}

export function getPostAuthKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth_keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth_keys.post>[0]
      options?: Parameters<typeof client.auth_keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.auth_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth_keys.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth_keys.post>[0]
          options?: Parameters<typeof client.auth_keys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthKeysAddUserIdMutationKey() {
  return ['auth_keys', '/auth_keys/add/{userId}', 'POST'] as const
}

export function getPostAuthKeysAddUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth_keys.add>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth_keys.add>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth_keys.add>['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth_keys.add>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthKeysAddUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth_keys.add(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthKeysAddUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth_keys.add>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth_keys.add>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth_keys.add>['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth_keys.add>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthKeysAddUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthKeysViewAuthKeyIdQueryKey(
  params: Parameters<typeof client.auth_keys.view>[0],
) {
  return ['auth_keys', '/auth_keys/view/{authKeyId}', params] as const
}

export function getAuthKeysViewAuthKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth_keys.view>[0],
  options?: Parameters<ReturnType<typeof client.auth_keys.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthKeysViewAuthKeyIdQueryKey>
  >({
    queryKey: getAuthKeysViewAuthKeyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth_keys
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthKeysViewAuthKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth_keys.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthKeysViewAuthKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth_keys.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthKeysViewAuthKeyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthKeysViewAuthKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth_keys.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth_keys.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthKeysViewAuthKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth_keys.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthKeysViewAuthKeyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAuthKeysEditAuthKeyIdMutationKey() {
  return ['auth_keys', '/auth_keys/edit/{authKeyId}', 'POST'] as const
}

export function getPostAuthKeysEditAuthKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.edit>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth_keys.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth_keys.edit>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth_keys.edit>['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth_keys.edit>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthKeysEditAuthKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth_keys.edit(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthKeysEditAuthKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.edit>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth_keys.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth_keys.edit>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth_keys.edit>['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth_keys.edit>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthKeysEditAuthKeyIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAuthKeysDeleteAuthKeyIdMutationKey() {
  return ['auth_keys', '/auth_keys/delete/{authKeyId}', 'DELETE'] as const
}

export function getDeleteAuthKeysDeleteAuthKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth_keys.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth_keys.delete>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth_keys.delete>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.auth_keys.delete>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthKeysDeleteAuthKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth_keys.delete(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthKeysDeleteAuthKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth_keys.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth_keys.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth_keys.delete>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.auth_keys.delete>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.auth_keys.delete>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthKeysDeleteAuthKeyIdMutationOptions<TError, TOnMutateResult>(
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

export function getUserSettingsQueryKey() {
  return ['user_settings', '/user_settings'] as const
}

export function getUserSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_settings.get>>['error'], null>,
>(options?: Parameters<typeof client.user_settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user_settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserSettingsQueryKey>
  >({
    queryKey: getUserSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserSettings<
  TData = Extract<Awaited<ReturnType<typeof client.user_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserSettings<
  TData = Extract<Awaited<ReturnType<typeof client.user_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserSettingsMutationKey() {
  return ['user_settings', '/user_settings', 'POST'] as const
}

export function getPostUserSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user_settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user_settings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user_settings.post>[0]
      options?: Parameters<typeof client.user_settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.user_settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user_settings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user_settings.post>[0]
          options?: Parameters<typeof client.user_settings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserSettingsViewUserSettingIdQueryKey(
  params: Parameters<typeof client.user_settings.view>[0],
) {
  return ['user_settings', '/user_settings/view/{userSettingId}', params] as const
}

export function getUserSettingsViewUserSettingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_settings.view>[0],
  options?: Parameters<ReturnType<typeof client.user_settings.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserSettingsViewUserSettingIdQueryKey>
  >({
    queryKey: getUserSettingsViewUserSettingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_settings
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserSettingsViewUserSettingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_settings.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserSettingsViewUserSettingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_settings.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserSettingsViewUserSettingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserSettingsViewUserSettingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_settings.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_settings.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserSettingsViewUserSettingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_settings.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserSettingsViewUserSettingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserSettingsSetSettingUserIdUserSettingNameMutationKey() {
  return ['user_settings', '/user_settings/setSetting/{userId}/{userSettingName}', 'POST'] as const
}

export function getPostUserSettingsSetSettingUserIdUserSettingNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user_settings.setSetting>[0],
  params2: Parameters<ReturnType<typeof client.user_settings.setSetting>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserSettingsSetSettingUserIdUserSettingNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_settings
        .setSetting(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserSettingsSetSettingUserIdUserSettingName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user_settings.setSetting>[0],
  params2: Parameters<ReturnType<typeof client.user_settings.setSetting>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.user_settings.setSetting>>['post']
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
  const mutationDefaults = getPostUserSettingsSetSettingUserIdUserSettingNameMutationOptions<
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

export function getUserSettingsGetSettingUserIdUserSettingNameQueryKey(
  params: Parameters<typeof client.user_settings.getSetting>[0],
  params2: Parameters<ReturnType<typeof client.user_settings.getSetting>>[0],
) {
  return [
    'user_settings',
    '/user_settings/getSetting/{userId}/{userSettingName}',
    params,
    params2,
  ] as const
}

export function getUserSettingsGetSettingUserIdUserSettingNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_settings.getSetting>[0],
  params2: Parameters<ReturnType<typeof client.user_settings.getSetting>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserSettingsGetSettingUserIdUserSettingNameQueryKey>
  >({
    queryKey: getUserSettingsGetSettingUserIdUserSettingNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_settings
        .getSetting(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserSettingsGetSettingUserIdUserSettingName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_settings.getSetting>[0],
  params2: Parameters<ReturnType<typeof client.user_settings.getSetting>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserSettingsGetSettingUserIdUserSettingNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserSettingsGetSettingUserIdUserSettingNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserSettingsGetSettingUserIdUserSettingName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_settings.getSetting>[0],
  params2: Parameters<ReturnType<typeof client.user_settings.getSetting>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserSettingsGetSettingUserIdUserSettingNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user_settings.getSetting>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserSettingsGetSettingUserIdUserSettingNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserSettingsDeleteUserSettingIdMutationKey() {
  return ['user_settings', '/user_settings/delete/{userSettingId}', 'DELETE'] as const
}

export function getDeleteUserSettingsDeleteUserSettingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_settings.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user_settings.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_settings.delete>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user_settings.delete>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user_settings.delete>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserSettingsDeleteUserSettingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_settings.delete(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserSettingsDeleteUserSettingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_settings.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user_settings.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_settings.delete>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.user_settings.delete>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.user_settings.delete>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserSettingsDeleteUserSettingIdMutationOptions<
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

export function getTaxonomiesQueryKey() {
  return ['taxonomies', '/taxonomies'] as const
}

export function getTaxonomiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomies.get>>['error'], null>,
>(options?: Parameters<typeof client.taxonomies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaxonomiesQueryKey>
  >({
    queryKey: getTaxonomiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.taxonomies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaxonomies<
  TData = Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaxonomiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.taxonomies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaxonomiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaxonomies<
  TData = Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.taxonomies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaxonomiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.taxonomies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaxonomiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaxonomiesViewTaxonomyIdQueryKey(
  params: Parameters<typeof client.taxonomies.view>[0],
) {
  return ['taxonomies', '/taxonomies/view/{taxonomyId}', params] as const
}

export function getTaxonomiesViewTaxonomyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.view>[0],
  options?: Parameters<ReturnType<typeof client.taxonomies.view>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaxonomiesViewTaxonomyIdQueryKey>
  >({
    queryKey: getTaxonomiesViewTaxonomyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.taxonomies
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaxonomiesViewTaxonomyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.view>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxonomiesViewTaxonomyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.taxonomies.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTaxonomiesViewTaxonomyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaxonomiesViewTaxonomyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxonomies.view>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxonomiesViewTaxonomyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.taxonomies.view>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaxonomiesViewTaxonomyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTaxonomiesEnableTaxonomyIdMutationKey() {
  return ['taxonomies', '/taxonomies/enable/{taxonomyId}', 'POST'] as const
}

export function getPostTaxonomiesEnableTaxonomyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.enable>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.taxonomies.enable>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.taxonomies.enable>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.taxonomies.enable>['post']>[0]
      options?: Parameters<ReturnType<typeof client.taxonomies.enable>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaxonomiesEnableTaxonomyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.taxonomies.enable(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTaxonomiesEnableTaxonomyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.enable>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.taxonomies.enable>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxonomies.enable>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.taxonomies.enable>['post']>[0]
          options?: Parameters<ReturnType<typeof client.taxonomies.enable>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTaxonomiesEnableTaxonomyIdMutationOptions<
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

export function getPostTaxonomiesDisableTaxonomyIdMutationKey() {
  return ['taxonomies', '/taxonomies/disable/{taxonomyId}', 'POST'] as const
}

export function getPostTaxonomiesDisableTaxonomyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.disable>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.taxonomies.disable>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.taxonomies.disable>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.taxonomies.disable>['post']>[0]
      options?: Parameters<ReturnType<typeof client.taxonomies.disable>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaxonomiesDisableTaxonomyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.taxonomies.disable(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTaxonomiesDisableTaxonomyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.disable>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.taxonomies.disable>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxonomies.disable>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.taxonomies.disable>['post']>[0]
          options?: Parameters<ReturnType<typeof client.taxonomies.disable>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTaxonomiesDisableTaxonomyIdMutationOptions<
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

export function getPostTaxonomiesUpdateMutationKey() {
  return ['taxonomies', '/taxonomies/update', 'POST'] as const
}

export function getPostTaxonomiesUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomies.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.taxonomies.update.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.taxonomies.update.post>[0]
      options?: Parameters<typeof client.taxonomies.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaxonomiesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.taxonomies.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTaxonomiesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomies.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.taxonomies.update.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.taxonomies.update.post>[0]
          options?: Parameters<typeof client.taxonomies.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTaxonomiesUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaxonomiesTaxonomyTagsTaxonomyIdQueryKey(
  params: Parameters<typeof client.taxonomies.taxonomy_tags>[0],
) {
  return ['taxonomies', '/taxonomies/taxonomy_tags/{taxonomyId}', params] as const
}

export function getTaxonomiesTaxonomyTagsTaxonomyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.taxonomy_tags>[0],
  options?: Parameters<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaxonomiesTaxonomyTagsTaxonomyIdQueryKey>
  >({
    queryKey: getTaxonomiesTaxonomyTagsTaxonomyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.taxonomies
        .taxonomy_tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaxonomiesTaxonomyTagsTaxonomyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.taxonomy_tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxonomiesTaxonomyTagsTaxonomyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTaxonomiesTaxonomyTagsTaxonomyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaxonomiesTaxonomyTagsTaxonomyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.taxonomy_tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxonomiesTaxonomyTagsTaxonomyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.taxonomies.taxonomy_tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaxonomiesTaxonomyTagsTaxonomyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTaxonomiesExportTaxonomyIdQueryKey(
  params: Parameters<typeof client.taxonomies.export>[0],
) {
  return ['taxonomies', '/taxonomies/export/{taxonomyId}', params] as const
}

export function getTaxonomiesExportTaxonomyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.export>[0],
  options?: Parameters<ReturnType<typeof client.taxonomies.export>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaxonomiesExportTaxonomyIdQueryKey>
  >({
    queryKey: getTaxonomiesExportTaxonomyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.taxonomies
        .export(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaxonomiesExportTaxonomyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.export>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxonomiesExportTaxonomyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.taxonomies.export>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTaxonomiesExportTaxonomyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaxonomiesExportTaxonomyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.taxonomies.export>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.taxonomies.export>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxonomiesExportTaxonomyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.taxonomies.export>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaxonomiesExportTaxonomyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
