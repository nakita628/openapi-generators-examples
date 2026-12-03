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

export function getAlmawsKey() {
  return ['almaws'] as const
}

export function getAlmawsV1TaskListsPrintoutsQueryKey(
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['almaws', '/almaws/v1/task-lists/printouts', keyArgs] as const
}

export function getAlmawsV1TaskListsPrintoutsQueryOptions(
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['get']>[0],
) {
  return {
    queryKey: getAlmawsV1TaskListsPrintoutsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.almaws.v1['task-lists'].printouts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlmawsV1TaskListsPrintoutsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlmawsV1TaskListsPrintoutsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.almaws.v1['task-lists'].printouts.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0]>,
) {
  return ['almaws', '/almaws/v1/task-lists/printouts/{printout_id}', toValue(params)] as const
}

export function getAlmawsV1TaskListsPrintoutsPrintoutIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0]>,
  options?: Parameters<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAlmawsV1TaskListsPrintoutsPrintoutIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.almaws.v1['task-lists']
        .printouts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAlmawsV1TaskListsPrintoutsPrintoutIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAlmawsV1TaskListsPrintoutsPrintoutIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.almaws.v1['task-lists']
          .printouts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0]>) {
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
        .printouts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAlmawsV1TaskListsRequestedResourcesQueryOptions(
  options: Parameters<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>[0],
) {
  return {
    queryKey: getAlmawsV1TaskListsRequestedResourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.almaws.v1['task-lists']['requested-resources'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAlmawsV1TaskListsRequestedResourcesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAlmawsV1TaskListsRequestedResourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.almaws.v1['task-lists']['requested-resources'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getAlmawsV1TaskListsRsLendingRequestsQueryOptions(
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>[0],
) {
  return {
    queryKey: getAlmawsV1TaskListsRsLendingRequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.almaws.v1['task-lists'].rs['lending-requests'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAlmawsV1TaskListsRsLendingRequestsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAlmawsV1TaskListsRsLendingRequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.almaws.v1['task-lists'].rs['lending-requests'].get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getAlmawsV1TaskListsTestQueryOptions(
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['get']>[0],
) {
  return {
    queryKey: getAlmawsV1TaskListsTestQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.almaws.v1['task-lists'].test.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlmawsV1TaskListsTestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlmawsV1TaskListsTestQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.almaws.v1['task-lists'].test.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
