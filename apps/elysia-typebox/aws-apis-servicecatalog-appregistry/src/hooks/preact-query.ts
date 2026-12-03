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

export function getApplicationsKey() {
  return ['applications'] as const
}

export function getAttributeGroupsKey() {
  return ['attribute-groups'] as const
}

export function getConfigurationKey() {
  return ['configuration'] as const
}

export function getSyncKey() {
  return ['sync'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutApplicationsApplicationAttributeGroupsAttributeGroupMutationKey() {
  return [
    'applications',
    '/applications/{application}/attribute-groups/{attributeGroup}',
    'PUT',
  ] as const
}

export function getPutApplicationsApplicationAttributeGroupsAttributeGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  params2: Parameters<ReturnType<typeof client.applications>['attribute-groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApplicationsApplicationAttributeGroupsAttributeGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(params)
        ['attribute-groups'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApplicationsApplicationAttributeGroupsAttributeGroup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  params2: Parameters<ReturnType<typeof client.applications>['attribute-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['put']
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
    getPutApplicationsApplicationAttributeGroupsAttributeGroupMutationOptions<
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

export function getDeleteApplicationsApplicationAttributeGroupsAttributeGroupMutationKey() {
  return [
    'applications',
    '/applications/{application}/attribute-groups/{attributeGroup}',
    'DELETE',
  ] as const
}

export function getDeleteApplicationsApplicationAttributeGroupsAttributeGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  params2: Parameters<ReturnType<typeof client.applications>['attribute-groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApplicationsApplicationAttributeGroupsAttributeGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(params)
        ['attribute-groups'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApplicationsApplicationAttributeGroupsAttributeGroup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  params2: Parameters<ReturnType<typeof client.applications>['attribute-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.applications>['attribute-groups']>['delete']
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
    getDeleteApplicationsApplicationAttributeGroupsAttributeGroupMutationOptions<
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

export function getApplicationsApplicationResourcesResourceTypeResourceQueryKey(
  params: Parameters<typeof client.applications>[0],
  params2: Parameters<ReturnType<typeof client.applications>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.applications>['resources']>>[0],
) {
  return [
    'applications',
    '/applications/{application}/resources/{resourceType}/{resource}',
    params,
    params2,
    params3,
  ] as const
}

export function getApplicationsApplicationResourcesResourceTypeResourceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  params2: Parameters<ReturnType<typeof client.applications>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.applications>['resources']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApplicationsApplicationResourcesResourceTypeResourceQueryKey>
  >({
    queryKey: getApplicationsApplicationResourcesResourceTypeResourceQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .applications(params)
        .resources(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApplicationsApplicationResourcesResourceTypeResource<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  params2: Parameters<ReturnType<typeof client.applications>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.applications>['resources']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsApplicationResourcesResourceTypeResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApplicationsApplicationResourcesResourceTypeResourceQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApplicationsApplicationResourcesResourceTypeResource<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  params2: Parameters<ReturnType<typeof client.applications>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.applications>['resources']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsApplicationResourcesResourceTypeResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApplicationsApplicationResourcesResourceTypeResourceQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApplicationsApplicationResourcesResourceTypeResourceMutationKey() {
  return [
    'applications',
    '/applications/{application}/resources/{resourceType}/{resource}',
    'PUT',
  ] as const
}

export function getPutApplicationsApplicationResourcesResourceTypeResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  params2: Parameters<ReturnType<typeof client.applications>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.applications>['resources']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApplicationsApplicationResourcesResourceTypeResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(params)
        .resources(params2)(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApplicationsApplicationResourcesResourceTypeResource<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  params2: Parameters<ReturnType<typeof client.applications>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.applications>['resources']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['put']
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
    getPutApplicationsApplicationResourcesResourceTypeResourceMutationOptions<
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

export function getDeleteApplicationsApplicationResourcesResourceTypeResourceMutationKey() {
  return [
    'applications',
    '/applications/{application}/resources/{resourceType}/{resource}',
    'DELETE',
  ] as const
}

export function getDeleteApplicationsApplicationResourcesResourceTypeResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  params2: Parameters<ReturnType<typeof client.applications>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.applications>['resources']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApplicationsApplicationResourcesResourceTypeResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(params)
        .resources(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApplicationsApplicationResourcesResourceTypeResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  params2: Parameters<ReturnType<typeof client.applications>['resources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.applications>['resources']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.applications>['resources']>>['delete']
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
    getDeleteApplicationsApplicationResourcesResourceTypeResourceMutationOptions<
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

export function getApplicationsQueryKey(options?: Parameters<typeof client.applications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['applications', '/applications', keyArgs] as const
}

export function getApplicationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.applications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.applications.get>>['error'], null>,
>(options?: Parameters<typeof client.applications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.applications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApplicationsQueryKey>
  >({
    queryKey: getApplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApplications<
  TData = Extract<Awaited<ReturnType<typeof client.applications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.applications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.applications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.applications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApplications<
  TData = Extract<Awaited<ReturnType<typeof client.applications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.applications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.applications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.applications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApplicationsMutationKey() {
  return ['applications', '/applications', 'POST'] as const
}

export function getPostApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.applications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.applications.post>[0]
      options?: Parameters<typeof client.applications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.applications.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.applications.post>[0]
          options?: Parameters<typeof client.applications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAttributeGroupsQueryKey(
  options?: Parameters<(typeof client)['attribute-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attribute-groups', '/attribute-groups', keyArgs] as const
}

export function getAttributeGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['attribute-groups']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['attribute-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttributeGroupsQueryKey>
  >({
    queryKey: getAttributeGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['attribute-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAttributeGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['attribute-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['attribute-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAttributeGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAttributeGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['attribute-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['attribute-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAttributeGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAttributeGroupsMutationKey() {
  return ['attribute-groups', '/attribute-groups', 'POST'] as const
}

export function getPostAttributeGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['attribute-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['attribute-groups']['post']>[0]
      options?: Parameters<(typeof client)['attribute-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttributeGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attribute-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAttributeGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['attribute-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['attribute-groups']['post']>[0]
          options?: Parameters<(typeof client)['attribute-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAttributeGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApplicationsApplicationQueryKey(
  params: Parameters<typeof client.applications>[0],
) {
  return ['applications', '/applications/{application}', params] as const
}

export function getApplicationsApplicationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: Parameters<ReturnType<typeof client.applications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApplicationsApplicationQueryKey>
  >({
    queryKey: getApplicationsApplicationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .applications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApplicationsApplication<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApplicationsApplicationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApplicationsApplication<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApplicationsApplicationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApplicationsApplicationMutationKey() {
  return ['applications', '/applications/{application}', 'DELETE'] as const
}

export function getDeleteApplicationsApplicationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.applications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.applications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApplicationsApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApplicationsApplication<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.applications>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.applications>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApplicationsApplicationMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApplicationsApplicationMutationKey() {
  return ['applications', '/applications/{application}', 'PATCH'] as const
}

export function getPatchApplicationsApplicationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.applications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.applications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApplicationsApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApplicationsApplication<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.applications>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.applications>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApplicationsApplicationMutationOptions<TError, TOnMutateResult>(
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

export function getAttributeGroupsAttributeGroupQueryKey(
  params: Parameters<(typeof client)['attribute-groups']>[0],
) {
  return ['attribute-groups', '/attribute-groups/{attributeGroup}', params] as const
}

export function getAttributeGroupsAttributeGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['attribute-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['attribute-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttributeGroupsAttributeGroupQueryKey>
  >({
    queryKey: getAttributeGroupsAttributeGroupQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['attribute-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAttributeGroupsAttributeGroup<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['attribute-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributeGroupsAttributeGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['attribute-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAttributeGroupsAttributeGroupQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAttributeGroupsAttributeGroup<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['attribute-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributeGroupsAttributeGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['attribute-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAttributeGroupsAttributeGroupQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAttributeGroupsAttributeGroupMutationKey() {
  return ['attribute-groups', '/attribute-groups/{attributeGroup}', 'DELETE'] as const
}

export function getDeleteAttributeGroupsAttributeGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['attribute-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['attribute-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['attribute-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAttributeGroupsAttributeGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attribute-groups'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAttributeGroupsAttributeGroup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['attribute-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['attribute-groups']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['attribute-groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAttributeGroupsAttributeGroupMutationOptions<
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

export function getPatchAttributeGroupsAttributeGroupMutationKey() {
  return ['attribute-groups', '/attribute-groups/{attributeGroup}', 'PATCH'] as const
}

export function getPatchAttributeGroupsAttributeGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['attribute-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['attribute-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['attribute-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAttributeGroupsAttributeGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attribute-groups'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAttributeGroupsAttributeGroup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['attribute-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['attribute-groups']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['attribute-groups']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['attribute-groups']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAttributeGroupsAttributeGroupMutationOptions<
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

export function getConfigurationQueryKey() {
  return ['configuration', '/configuration'] as const
}

export function getConfigurationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configuration.get>>['error'], null>,
>(options?: Parameters<typeof client.configuration.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigurationQueryKey>
  >({
    queryKey: getConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfiguration<
  TData = Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configuration.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfiguration<
  TData = Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configuration.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutConfigurationMutationKey() {
  return ['configuration', '/configuration', 'PUT'] as const
}

export function getPutConfigurationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.configuration.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.configuration.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.configuration.put>[0]
      options?: Parameters<typeof client.configuration.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.configuration.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.configuration.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.configuration.put>[0]
          options?: Parameters<typeof client.configuration.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApplicationsApplicationAttributeGroupsQueryKey(
  params: Parameters<typeof client.applications>[0],
  options?: Parameters<ReturnType<typeof client.applications>['attribute-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['applications', '/applications/{application}/attribute-groups', params, keyArgs] as const
}

export function getApplicationsApplicationAttributeGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['attribute-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['attribute-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: Parameters<ReturnType<typeof client.applications>['attribute-groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['attribute-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApplicationsApplicationAttributeGroupsQueryKey>
  >({
    queryKey: getApplicationsApplicationAttributeGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .applications(params)
        ['attribute-groups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApplicationsApplicationAttributeGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['attribute-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['attribute-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['attribute-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsApplicationAttributeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.applications>['attribute-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApplicationsApplicationAttributeGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApplicationsApplicationAttributeGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['attribute-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['attribute-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['attribute-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsApplicationAttributeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.applications>['attribute-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApplicationsApplicationAttributeGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApplicationsApplicationResourcesQueryKey(
  params: Parameters<typeof client.applications>[0],
  options?: Parameters<ReturnType<typeof client.applications>['resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['applications', '/applications/{application}/resources', params, keyArgs] as const
}

export function getApplicationsApplicationResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['resources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: Parameters<ReturnType<typeof client.applications>['resources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['resources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApplicationsApplicationResourcesQueryKey>
  >({
    queryKey: getApplicationsApplicationResourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .applications(params)
        .resources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApplicationsApplicationResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['resources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['resources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsApplicationResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.applications>['resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApplicationsApplicationResourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApplicationsApplicationResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['resources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.applications>['resources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsApplicationResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.applications>['resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApplicationsApplicationResourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApplicationsApplicationAttributeGroupDetailsQueryKey(
  params: Parameters<typeof client.applications>[0],
  options?: Parameters<ReturnType<typeof client.applications>['attribute-group-details']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'applications',
    '/applications/{application}/attribute-group-details',
    params,
    keyArgs,
  ] as const
}

export function getApplicationsApplicationAttributeGroupDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['attribute-group-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.applications>['attribute-group-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: Parameters<ReturnType<typeof client.applications>['attribute-group-details']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['attribute-group-details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApplicationsApplicationAttributeGroupDetailsQueryKey>
  >({
    queryKey: getApplicationsApplicationAttributeGroupDetailsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .applications(params)
        ['attribute-group-details'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApplicationsApplicationAttributeGroupDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['attribute-group-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.applications>['attribute-group-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.applications>['attribute-group-details']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsApplicationAttributeGroupDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.applications>['attribute-group-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApplicationsApplicationAttributeGroupDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApplicationsApplicationAttributeGroupDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['attribute-group-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.applications>['attribute-group-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.applications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.applications>['attribute-group-details']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApplicationsApplicationAttributeGroupDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.applications>['attribute-group-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApplicationsApplicationAttributeGroupDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncResourceTypeResourceMutationKey() {
  return ['sync', '/sync/{resourceType}/{resource}', 'POST'] as const
}

export function getPostSyncResourceTypeResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sync>[0],
  params2: Parameters<ReturnType<typeof client.sync>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sync>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sync>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncResourceTypeResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncResourceTypeResource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sync>[0],
  params2: Parameters<ReturnType<typeof client.sync>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sync>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sync>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncResourceTypeResourceMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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
