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

export function getAlmawsKey() {
  return ['almaws'] as const
}

export function getAlmawsV1TaskListsPrintoutsQueryKey(
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['almaws', '/almaws/v1/task-lists/printouts', keyArgs] as const
}

export function getAlmawsV1TaskListsPrintoutsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlmawsV1TaskListsPrintoutsQueryKey>
  >({
    queryKey: getAlmawsV1TaskListsPrintoutsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.almaws.v1['task-lists'].printouts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAlmawsV1TaskListsPrintouts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlmawsV1TaskListsPrintoutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAlmawsV1TaskListsPrintoutsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAlmawsV1TaskListsPrintouts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlmawsV1TaskListsPrintoutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAlmawsV1TaskListsPrintoutsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAlmawsV1TaskListsPrintoutsMutationKey() {
  return ['almaws', '/almaws/v1/task-lists/printouts', 'POST'] as const
}

export function getPostAlmawsV1TaskListsPrintoutsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['post']>[0]
      options: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlmawsV1TaskListsPrintoutsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.almaws.v1['task-lists'].printouts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlmawsV1TaskListsPrintouts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['post']>[0]
          options: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlmawsV1TaskListsPrintoutsMutationOptions<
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

export function getAlmawsV1TaskListsPrintoutsPrintoutIdQueryKey(
  params: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0],
) {
  return ['almaws', '/almaws/v1/task-lists/printouts/{printout_id}', params] as const
}

export function getAlmawsV1TaskListsPrintoutsPrintoutIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0],
  options?: Parameters<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlmawsV1TaskListsPrintoutsPrintoutIdQueryKey>
  >({
    queryKey: getAlmawsV1TaskListsPrintoutsPrintoutIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.almaws.v1['task-lists']
        .printouts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAlmawsV1TaskListsPrintoutsPrintoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlmawsV1TaskListsPrintoutsPrintoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAlmawsV1TaskListsPrintoutsPrintoutIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAlmawsV1TaskListsPrintoutsPrintoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlmawsV1TaskListsPrintoutsPrintoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAlmawsV1TaskListsPrintoutsPrintoutIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAlmawsV1TaskListsPrintoutsPrintoutIdMutationKey() {
  return ['almaws', '/almaws/v1/task-lists/printouts/{printout_id}', 'POST'] as const
}

export function getPostAlmawsV1TaskListsPrintoutsPrintoutIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']>[0]
      options: Parameters<
        ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlmawsV1TaskListsPrintoutsPrintoutIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.almaws.v1['task-lists']
        .printouts(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlmawsV1TaskListsPrintoutsPrintoutId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']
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
  const mutationDefaults = getPostAlmawsV1TaskListsPrintoutsPrintoutIdMutationOptions<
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

export function getAlmawsV1TaskListsRequestedResourcesQueryKey(
  options: Parameters<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['almaws', '/almaws/v1/task-lists/requested-resources', keyArgs] as const
}

export function getAlmawsV1TaskListsRequestedResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlmawsV1TaskListsRequestedResourcesQueryKey>
  >({
    queryKey: getAlmawsV1TaskListsRequestedResourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.almaws.v1['task-lists']['requested-resources'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAlmawsV1TaskListsRequestedResources<
  TData = Extract<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlmawsV1TaskListsRequestedResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAlmawsV1TaskListsRequestedResourcesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAlmawsV1TaskListsRequestedResources<
  TData = Extract<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlmawsV1TaskListsRequestedResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAlmawsV1TaskListsRequestedResourcesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAlmawsV1TaskListsRequestedResourcesMutationKey() {
  return ['almaws', '/almaws/v1/task-lists/requested-resources', 'POST'] as const
}

export function getPostAlmawsV1TaskListsRequestedResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.almaws.v1)['task-lists']['requested-resources']['post']>[0]
      options?: Parameters<
        (typeof client.almaws.v1)['task-lists']['requested-resources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlmawsV1TaskListsRequestedResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.almaws.v1['task-lists']['requested-resources'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAlmawsV1TaskListsRequestedResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['post']>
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
            ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.almaws.v1)['task-lists']['requested-resources']['post']
          >[0]
          options?: Parameters<
            (typeof client.almaws.v1)['task-lists']['requested-resources']['post']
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
  const mutationDefaults = getPostAlmawsV1TaskListsRequestedResourcesMutationOptions<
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

export function getAlmawsV1TaskListsRsLendingRequestsQueryKey(
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['almaws', '/almaws/v1/task-lists/rs/lending-requests', keyArgs] as const
}

export function getAlmawsV1TaskListsRsLendingRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlmawsV1TaskListsRsLendingRequestsQueryKey>
  >({
    queryKey: getAlmawsV1TaskListsRsLendingRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.almaws.v1['task-lists'].rs['lending-requests'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAlmawsV1TaskListsRsLendingRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlmawsV1TaskListsRsLendingRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAlmawsV1TaskListsRsLendingRequestsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAlmawsV1TaskListsRsLendingRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlmawsV1TaskListsRsLendingRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAlmawsV1TaskListsRsLendingRequestsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAlmawsV1TaskListsRsLendingRequestsMutationKey() {
  return ['almaws', '/almaws/v1/task-lists/rs/lending-requests', 'POST'] as const
}

export function getPostAlmawsV1TaskListsRsLendingRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']
      >[0]
      options?: Parameters<
        (typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlmawsV1TaskListsRsLendingRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.almaws.v1['task-lists'].rs['lending-requests'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAlmawsV1TaskListsRsLendingRequests<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']>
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
            ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']
          >[0]
          options?: Parameters<
            (typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']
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
  const mutationDefaults = getPostAlmawsV1TaskListsRsLendingRequestsMutationOptions<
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

export function getAlmawsV1TaskListsTestQueryKey() {
  return ['almaws', '/almaws/v1/task-lists/test'] as const
}

export function getAlmawsV1TaskListsTestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlmawsV1TaskListsTestQueryKey>
  >({
    queryKey: getAlmawsV1TaskListsTestQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.almaws.v1['task-lists'].test.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAlmawsV1TaskListsTest<
  TData = Extract<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlmawsV1TaskListsTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAlmawsV1TaskListsTestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAlmawsV1TaskListsTest<
  TData = Extract<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlmawsV1TaskListsTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAlmawsV1TaskListsTestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAlmawsV1TaskListsTestMutationKey() {
  return ['almaws', '/almaws/v1/task-lists/test', 'POST'] as const
}

export function getPostAlmawsV1TaskListsTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['post']>[0]
      options?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlmawsV1TaskListsTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.almaws.v1['task-lists'].test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlmawsV1TaskListsTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['post']>[0]
          options?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlmawsV1TaskListsTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
