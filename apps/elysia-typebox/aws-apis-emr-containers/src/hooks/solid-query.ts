import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getJobtemplatesKey() {
  return ['jobtemplates'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getVirtualclustersKey() {
  return ['virtualclusters'] as const
}

export function getVirtualclustersVirtualClusterIdJobrunsJobRunIdQueryKey(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0],
) {
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/jobruns/{jobRunId}',
    params,
    params2,
  ] as const
}

export function getVirtualclustersVirtualClusterIdJobrunsJobRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualclustersVirtualClusterIdJobrunsJobRunIdQueryKey>
  >({
    queryKey: getVirtualclustersVirtualClusterIdJobrunsJobRunIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .virtualclusters(params)
        .jobruns(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVirtualclustersVirtualClusterIdJobrunsJobRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.virtualclusters>[0],
  params2: () => Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVirtualclustersVirtualClusterIdJobrunsJobRunIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVirtualclustersVirtualClusterIdJobrunsJobRunIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteVirtualclustersVirtualClusterIdJobrunsJobRunIdMutationKey() {
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/jobruns/{jobRunId}',
    'DELETE',
  ] as const
}

export function getDeleteVirtualclustersVirtualClusterIdJobrunsJobRunIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVirtualclustersVirtualClusterIdJobrunsJobRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .virtualclusters(params)
        .jobruns(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVirtualclustersVirtualClusterIdJobrunsJobRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.virtualclusters>[0],
  params2: () => Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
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
    const mutationDefaults = getDeleteVirtualclustersVirtualClusterIdJobrunsJobRunIdMutationOptions<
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

export function getJobtemplatesQueryKey(options?: Parameters<typeof client.jobtemplates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobtemplates', '/jobtemplates', keyArgs] as const
}

export function getJobtemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jobtemplates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobtemplates.get>>['error'], null>,
>(options?: Parameters<typeof client.jobtemplates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jobtemplates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobtemplatesQueryKey>
  >({
    queryKey: getJobtemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jobtemplates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createJobtemplates<
  TData = Extract<Awaited<ReturnType<typeof client.jobtemplates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobtemplates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.jobtemplates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getJobtemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobtemplates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJobtemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostJobtemplatesMutationKey() {
  return ['jobtemplates', '/jobtemplates', 'POST'] as const
}

export function getPostJobtemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.jobtemplates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.jobtemplates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.jobtemplates.post>[0]
      options?: Parameters<typeof client.jobtemplates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobtemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobtemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJobtemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.jobtemplates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.jobtemplates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.jobtemplates.post>[0]
            options?: Parameters<typeof client.jobtemplates.post>[1]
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
    const mutationDefaults = getPostJobtemplatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVirtualclustersVirtualClusterIdEndpointsQueryKey(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/endpoints',
    params,
    keyArgs,
  ] as const
}

export function getVirtualclustersVirtualClusterIdEndpointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualclustersVirtualClusterIdEndpointsQueryKey>
  >({
    queryKey: getVirtualclustersVirtualClusterIdEndpointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .virtualclusters(params)
        .endpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVirtualclustersVirtualClusterIdEndpoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.virtualclusters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVirtualclustersVirtualClusterIdEndpointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVirtualclustersVirtualClusterIdEndpointsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVirtualclustersVirtualClusterIdEndpointsMutationKey() {
  return ['virtualclusters', '/virtualclusters/{virtualClusterId}/endpoints', 'POST'] as const
}

export function getPostVirtualclustersVirtualClusterIdEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.virtualclusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[0]
      options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVirtualclustersVirtualClusterIdEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualclusters(params).endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVirtualclustersVirtualClusterIdEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.virtualclusters>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[0]
            options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[1]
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
    const mutationDefaults = getPostVirtualclustersVirtualClusterIdEndpointsMutationOptions<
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

export function getVirtualclustersQueryKey(
  options?: Parameters<typeof client.virtualclusters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtualclusters', '/virtualclusters', keyArgs] as const
}

export function getVirtualclustersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.virtualclusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.virtualclusters.get>>['error'], null>,
>(options?: Parameters<typeof client.virtualclusters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.virtualclusters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualclustersQueryKey>
  >({
    queryKey: getVirtualclustersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.virtualclusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVirtualclusters<
  TData = Extract<Awaited<ReturnType<typeof client.virtualclusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.virtualclusters.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.virtualclusters.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVirtualclustersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.virtualclusters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVirtualclustersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostVirtualclustersMutationKey() {
  return ['virtualclusters', '/virtualclusters', 'POST'] as const
}

export function getPostVirtualclustersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualclusters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.virtualclusters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.virtualclusters.post>[0]
      options?: Parameters<typeof client.virtualclusters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVirtualclustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualclusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVirtualclusters<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualclusters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.virtualclusters.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.virtualclusters.post>[0]
            options?: Parameters<typeof client.virtualclusters.post>[1]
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
    const mutationDefaults = getPostVirtualclustersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getJobtemplatesTemplateIdQueryKey(
  params: Parameters<typeof client.jobtemplates>[0],
) {
  return ['jobtemplates', '/jobtemplates/{templateId}', params] as const
}

export function getJobtemplatesTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobtemplates>[0],
  options?: Parameters<ReturnType<typeof client.jobtemplates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobtemplatesTemplateIdQueryKey>
  >({
    queryKey: getJobtemplatesTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobtemplates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createJobtemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.jobtemplates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getJobtemplatesTemplateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobtemplates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getJobtemplatesTemplateIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteJobtemplatesTemplateIdMutationKey() {
  return ['jobtemplates', '/jobtemplates/{templateId}', 'DELETE'] as const
}

export function getDeleteJobtemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobtemplates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteJobtemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobtemplates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteJobtemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobtemplates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[1]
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
    const mutationDefaults = getDeleteJobtemplatesTemplateIdMutationOptions<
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

export function getVirtualclustersVirtualClusterIdEndpointsEndpointIdQueryKey(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0],
) {
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/endpoints/{endpointId}',
    params,
    params2,
  ] as const
}

export function getVirtualclustersVirtualClusterIdEndpointsEndpointIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualclustersVirtualClusterIdEndpointsEndpointIdQueryKey>
  >({
    queryKey: getVirtualclustersVirtualClusterIdEndpointsEndpointIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .virtualclusters(params)
        .endpoints(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVirtualclustersVirtualClusterIdEndpointsEndpointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.virtualclusters>[0],
  params2: () => Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVirtualclustersVirtualClusterIdEndpointsEndpointIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVirtualclustersVirtualClusterIdEndpointsEndpointIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteVirtualclustersVirtualClusterIdEndpointsEndpointIdMutationKey() {
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/endpoints/{endpointId}',
    'DELETE',
  ] as const
}

export function getDeleteVirtualclustersVirtualClusterIdEndpointsEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVirtualclustersVirtualClusterIdEndpointsEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .virtualclusters(params)
        .endpoints(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVirtualclustersVirtualClusterIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.virtualclusters>[0],
  params2: () => Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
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
      getDeleteVirtualclustersVirtualClusterIdEndpointsEndpointIdMutationOptions<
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

export function getVirtualclustersVirtualClusterIdQueryKey(
  params: Parameters<typeof client.virtualclusters>[0],
) {
  return ['virtualclusters', '/virtualclusters/{virtualClusterId}', params] as const
}

export function getVirtualclustersVirtualClusterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: Parameters<ReturnType<typeof client.virtualclusters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualclustersVirtualClusterIdQueryKey>
  >({
    queryKey: getVirtualclustersVirtualClusterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .virtualclusters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVirtualclustersVirtualClusterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.virtualclusters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVirtualclustersVirtualClusterIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.virtualclusters>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVirtualclustersVirtualClusterIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteVirtualclustersVirtualClusterIdMutationKey() {
  return ['virtualclusters', '/virtualclusters/{virtualClusterId}', 'DELETE'] as const
}

export function getDeleteVirtualclustersVirtualClusterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.virtualclusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVirtualclustersVirtualClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualclusters(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVirtualclustersVirtualClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.virtualclusters>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[1]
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
    const mutationDefaults = getDeleteVirtualclustersVirtualClusterIdMutationOptions<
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

export function getVirtualclustersVirtualClusterIdJobrunsQueryKey(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/jobruns',
    params,
    keyArgs,
  ] as const
}

export function getVirtualclustersVirtualClusterIdJobrunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualclustersVirtualClusterIdJobrunsQueryKey>
  >({
    queryKey: getVirtualclustersVirtualClusterIdJobrunsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .virtualclusters(params)
        .jobruns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVirtualclustersVirtualClusterIdJobruns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.virtualclusters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVirtualclustersVirtualClusterIdJobrunsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVirtualclustersVirtualClusterIdJobrunsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVirtualclustersVirtualClusterIdJobrunsMutationKey() {
  return ['virtualclusters', '/virtualclusters/{virtualClusterId}/jobruns', 'POST'] as const
}

export function getPostVirtualclustersVirtualClusterIdJobrunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.virtualclusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVirtualclustersVirtualClusterIdJobrunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.virtualclusters(params).jobruns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVirtualclustersVirtualClusterIdJobruns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.virtualclusters>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[1]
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
    const mutationDefaults = getPostVirtualclustersVirtualClusterIdJobrunsMutationOptions<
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
