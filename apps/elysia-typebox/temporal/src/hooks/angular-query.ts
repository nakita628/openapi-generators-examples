import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getClusterKey() {
  return ['cluster'] as const
}

export function getNamespacesKey() {
  return ['namespaces'] as const
}

export function getSystemInfoKey() {
  return ['system-info'] as const
}

export function getApiV1ClusterInfoQueryKey() {
  return ['api', '/api/v1/cluster-info'] as const
}

export function getApiV1ClusterInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['cluster-info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ClusterInfoQueryKey>
  >({
    queryKey: getApiV1ClusterInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['cluster-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1ClusterInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ClusterInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['cluster-info']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ClusterInfoQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiV1NamespacesQueryKey(
  options?: Parameters<typeof client.api.v1.namespaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces', keyArgs] as const
}

export function getApiV1NamespacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.namespaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesQueryKey>
  >({
    queryKey: getApiV1NamespacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.namespaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1Namespaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.namespaces.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1NamespacesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiV1NamespacesMutationKey() {
  return ['api', '/api/v1/namespaces', 'POST'] as const
}

export function getPostApiV1NamespacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.namespaces.post>[0]
      options?: Parameters<typeof client.api.v1.namespaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.namespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1Namespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.namespaces.post>[0]
          options?: Parameters<typeof client.api.v1.namespaces.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceActivitiesQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/activities', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceActivitiesQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceActivitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceActivitiesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedPauseMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities-deprecated/pause', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesDeprecatedPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activities-deprecated'].pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesDeprecatedPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivitiesDeprecatedPauseMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedResetMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities-deprecated/reset', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesDeprecatedResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activities-deprecated'].reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesDeprecatedReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivitiesDeprecatedResetMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities-deprecated/unpause', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activities-deprecated'].unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesDeprecatedUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.v1.namespaces
              >['activities-deprecated']['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities-deprecated/update-options',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.namespaces
        >['activities-deprecated']['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.v1.namespaces
          >['activities-deprecated']['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.api.v1.namespaces
        >['activities-deprecated']['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.api.v1.namespaces
        >['activities-deprecated']['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activities-deprecated']['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.namespaces
        >['activities-deprecated']['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.v1.namespaces
              >['activities-deprecated']['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.api.v1.namespaces
            >['activities-deprecated']['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.api.v1.namespaces
            >['activities-deprecated']['update-options']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceActivitiesActivityIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceActivitiesActivityIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceActivitiesActivityIdQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceActivitiesActivityIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceActivitiesActivityId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceActivitiesActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceActivitiesActivityIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceActivitiesActivityIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdCancelMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/cancel', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesActivityIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivitiesActivityIdCancelMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdCompleteMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/complete', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesActivityIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['complete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['complete']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivitiesActivityIdCompleteMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdFailMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/fail', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdFailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdFailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .fail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesActivityIdFail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceActivitiesActivityIdFailMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/heartbeat',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .heartbeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesActivityIdHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['heartbeat']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['heartbeat']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['heartbeat']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/outcome',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .outcome.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceActivitiesActivityIdOutcome<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['outcome']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdPauseMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/pause', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesActivityIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivitiesActivityIdPauseMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdResetMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/reset', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesActivityIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivitiesActivityIdResetMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/resolve-as-canceled',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities']
          >['resolve-as-canceled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        ['resolve-as-canceled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['resolve-as-canceled']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['resolve-as-canceled']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['resolve-as-canceled']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdTerminateMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/terminate',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesActivityIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['terminate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['terminate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['terminate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivitiesActivityIdTerminateMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdUnpauseMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/unpause', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesActivityIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivitiesActivityIdUnpauseMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/update-options',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities']
          >['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .activities(params2)
        ['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['update-options']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivityCompleteMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activity-complete', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivityCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivityCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activity-complete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivityComplete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceActivityCompleteMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceActivityCountQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/activity-count', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceActivityCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceActivityCountQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceActivityCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activity-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceActivityCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceActivityCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceActivityCountQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivityFailMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activity-fail', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivityFailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivityFailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activity-fail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivityFail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceActivityFailMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivityHeartbeatMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activity-heartbeat', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivityHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivityHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activity-heartbeat'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivityHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceActivityHeartbeatMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceActivityResolveAsCanceledMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activity-resolve-as-canceled', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceActivityResolveAsCanceledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceActivityResolveAsCanceledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['activity-resolve-as-canceled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceActivityResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceActivityResolveAsCanceledMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceArchivedWorkflowsQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/archived-workflows', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceArchivedWorkflowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceArchivedWorkflowsQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceArchivedWorkflowsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['archived-workflows'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceArchivedWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceArchivedWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceArchivedWorkflowsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceBatchOperationsQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/batch-operations', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceBatchOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceBatchOperationsQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceBatchOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['batch-operations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceBatchOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceBatchOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceBatchOperationsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceBatchOperationsJobIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/batch-operations/{jobId}',
    params,
    params2,
  ] as const
}

export function getApiV1NamespacesNamespaceBatchOperationsJobIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceBatchOperationsJobIdQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceBatchOperationsJobIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['batch-operations'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceBatchOperationsJobId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceBatchOperationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceBatchOperationsJobIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceBatchOperationsJobIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/batch-operations/{jobId}', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceBatchOperationsJobIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceBatchOperationsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['batch-operations'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceBatchOperationsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceBatchOperationsJobIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceBatchOperationsJobIdStopMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/batch-operations/{jobId}/stop', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceBatchOperationsJobIdStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['batch-operations']
          >['stop']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceBatchOperationsJobIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['batch-operations'](params2)
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceBatchOperationsJobIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['batch-operations']
              >['stop']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['batch-operations']
            >['stop']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['batch-operations']
            >['stop']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceBatchOperationsJobIdStopMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/current-deployment/{deployment.series_name}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['current-deployment'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/current-deployment/{seriesName}',
    params,
    params2,
  ] as const
}

export function getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['current-deployment'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceCurrentDeploymentSeriesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceDeploymentsQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/deployments', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceDeploymentsQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceDeploymentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey
    >
  >({
    queryKey: getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .deployments(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
    >['reachability']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}/reachability',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
        >['reachability']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
    >['reachability']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
          >['reachability']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey
    >
  >({
    queryKey:
      getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .deployments(params2)(params3)
        .reachability.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
        >['reachability']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
              >['reachability']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
      >['reachability']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceNexusOperationCountQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/nexus-operation-count', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceNexusOperationCountQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationCountQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceNexusOperationCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operation-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceNexusOperationCount<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceNexusOperationCountQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceNexusOperationsQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/nexus-operations', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceNexusOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceNexusOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceNexusOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceNexusOperationsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operations'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceNexusOperationsOperationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceNexusOperationsOperationIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceNexusOperationsOperationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operations'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceNexusOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceNexusOperationsOperationIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdCancelMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}/cancel',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
          >['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceNexusOperationsOperationIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operations'](params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceNexusOperationsOperationIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
              >['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['cancel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceNexusOperationsOperationIdCancelMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}/poll',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operations'](params2)
        .poll.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceNexusOperationsOperationIdPoll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
              >['poll']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceNexusOperationsOperationIdPollQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}/terminate',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
          >['terminate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['terminate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['terminate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['nexus-operations'](params2)
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceNexusOperationsOperationIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
              >['terminate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['terminate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['terminate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceScheduleCountQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/schedule-count', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceScheduleCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceScheduleCountQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceScheduleCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['schedule-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceScheduleCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceScheduleCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceScheduleCountQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceSchedulesQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/schedules', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceSchedulesQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceSchedulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceSchedulesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceSchedulesScheduleIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}', params, params2] as const
}

export function getApiV1NamespacesNamespaceSchedulesScheduleIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceSchedulesScheduleIdQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceSchedulesScheduleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceSchedulesScheduleId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceSchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceSchedulesScheduleIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceSchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceSchedulesScheduleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiV1NamespacesNamespaceSchedulesScheduleIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceSchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceSchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiV1NamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1NamespacesNamespaceSchedulesScheduleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['matching-times']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/matching-times',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['schedules']
        >['matching-times']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['schedules']
        >['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['matching-times']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['schedules']
          >['matching-times']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules(params2)
        ['matching-times'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['schedules']
        >['matching-times']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['schedules']
        >['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['schedules']
              >['matching-times']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['matching-times']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdPatchMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/patch', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdPatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceSchedulesScheduleIdPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules(params2)
        .patch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceSchedulesScheduleIdPatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceSchedulesScheduleIdPatchMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdUpdateMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/update', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceSchedulesScheduleIdUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .schedules(params2)
        .update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceSchedulesScheduleIdUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceSchedulesScheduleIdUpdateMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceSearchAttributesQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/search-attributes', params] as const
}

export function getApiV1NamespacesNamespaceSearchAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceSearchAttributesQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceSearchAttributesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['search-attributes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceSearchAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceSearchAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceSearchAttributesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/task-queues/{taskQueue}/update-config',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['update-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['task-queues']
          >['update-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['update-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['update-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['task-queues'](params2)
        ['update-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['update-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['task-queues']
              >['update-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['update-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['update-config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.namespaces>['task-queues']
    >['worker-build-id-compatibility']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/task-queues/{taskQueue}/worker-build-id-compatibility',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.namespaces>['task-queues']
    >['worker-build-id-compatibility']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['task-queues']
          >['worker-build-id-compatibility']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey
    >
  >({
    queryKey: getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['task-queues'](params2)
        ['worker-build-id-compatibility'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['task-queues']
              >['worker-build-id-compatibility']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['task-queues']
      >['worker-build-id-compatibility']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/task-queues/{taskQueue}/worker-versioning-rules',
    params,
    params2,
  ] as const
}

export function getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.namespaces>['task-queues']
    >['worker-versioning-rules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['task-queues']
          >['worker-versioning-rules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['task-queues'](params2)
        ['worker-versioning-rules'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['task-queues']
              >['worker-versioning-rules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['task-queues']
      >['worker-versioning-rules']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/task-queues/{task_queue.name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['task-queues'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceTaskQueuesTaskQueueName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceUpdateMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/update', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.namespaces(params).update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceUpdateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployment-versions'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey
    >
  >({
    queryKey:
      getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-compute-config',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['update-compute-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        ['update-compute-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['update-compute-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['update-compute-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['update-compute-config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-metadata',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['update-metadata']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        ['update-metadata'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['update-metadata']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['update-metadata']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['update-metadata']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/validate-compute-config',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['validate-compute-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        ['validate-compute-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['validate-compute-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['validate-compute-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['validate-compute-config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceWorkerDeploymentsQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/worker-deployments', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceWorkerDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkerDeploymentsQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkerDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceWorkerDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkerDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceWorkerDeploymentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}',
    params,
    params2,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}/set-current-version',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-current-version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'](params2)
        ['set-current-version'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['set-current-version']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-current-version']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-current-version']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}/set-manager',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-manager']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-manager']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-manager']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-manager']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'](params2)
        ['set-manager'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-manager']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['set-manager']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-manager']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-manager']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}/set-ramping-version',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-ramping-version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-deployments'](params2)
        ['set-ramping-version'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['set-ramping-version']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-ramping-version']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-ramping-version']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-task-reachability',
    params,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['worker-task-reachability'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceWorkerTaskReachability<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceWorkerTaskReachabilityQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceWorkersQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/workers', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceWorkersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkersQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceWorkers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceWorkersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workers/describe/{workerInstanceKey}',
    params,
    params2,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workers.describe(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkersFetchConfigMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workers/fetch-config', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkersFetchConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkersFetchConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workers['fetch-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkersFetchConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceWorkersFetchConfigMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkersHeartbeatMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workers/heartbeat', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkersHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkersHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workers.heartbeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkersHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceWorkersHeartbeatMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkersUpdateConfigMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workers/update-config', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkersUpdateConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkersUpdateConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workers['update-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkersUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceWorkersUpdateConfigMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceWorkflowCountQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/workflow-count', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceWorkflowCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowCountQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['workflow-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceWorkflowCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceWorkflowCountQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceWorkflowRulesQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/workflow-rules', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceWorkflowRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowRulesQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowRulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['workflow-rules'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceWorkflowRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceWorkflowRulesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowRulesMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflow-rules', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkflowRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['workflow-rules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceWorkflowRulesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/workflow-rules/{ruleId}', params, params2] as const
}

export function getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['workflow-rules'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceWorkflowRulesRuleId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceWorkflowRulesRuleIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteApiV1NamespacesNamespaceWorkflowRulesRuleIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflow-rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceWorkflowRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceWorkflowRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        ['workflow-rules'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiV1NamespacesNamespaceWorkflowRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1NamespacesNamespaceWorkflowRulesRuleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NamespacesNamespaceWorkflowsQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/workflows', params, keyArgs] as const
}

export function getApiV1NamespacesNamespaceWorkflowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceWorkflowsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceWorkflowsExecutionWorkflowId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history-reverse']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/history-reverse',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['history-reverse']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history-reverse']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['history-reverse']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey>
  >({
    queryKey: getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        ['history-reverse'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['history-reverse']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['history-reverse']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history-reverse']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/query/{query.query_type}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .query(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/trigger-rule',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['trigger-rule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['trigger-rule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['trigger-rule']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['trigger-rule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        ['trigger-rule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['trigger-rule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['trigger-rule']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['trigger-rule']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['trigger-rule']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflows/{workflowId}', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/complete',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['complete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['complete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['complete']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/fail',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['fail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['fail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['fail']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['fail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .fail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['fail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['fail']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['fail']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['fail']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/heartbeat',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['heartbeat']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .heartbeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['heartbeat']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['heartbeat']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['heartbeat']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/pause',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['pause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['pause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/reset',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['reset']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/resolve-as-canceled',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['resolve-as-canceled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        ['resolve-as-canceled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['resolve-as-canceled']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['resolve-as-canceled']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['resolve-as-canceled']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/unpause',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['unpause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['unpause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/update-options',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        ['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['update-options']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflows/{workflowId}/pause', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/signal-with-start/{signalName}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['signal-with-start']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        ['signal-with-start'](params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['workflows']
                >['signal-with-start']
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
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['signal-with-start']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['signal-with-start']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflows/{workflowId}/unpause', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/cancel',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/reset',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/signal/{signalName}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .signal(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/terminate',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['terminate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['terminate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['terminate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update-options',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        ['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['update-options']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update/{request.input.name}',
    'POST',
  ] as const
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(params)
        .workflows(params2)
        .update(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NexusEndpointsQueryKey(
  options?: Parameters<typeof client.api.v1.nexus.endpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/nexus/endpoints', keyArgs] as const
}

export function getApiV1NexusEndpointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.nexus.endpoints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NexusEndpointsQueryKey>
  >({
    queryKey: getApiV1NexusEndpointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.nexus.endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NexusEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NexusEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.nexus.endpoints.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1NexusEndpointsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiV1NexusEndpointsMutationKey() {
  return ['api', '/api/v1/nexus/endpoints', 'POST'] as const
}

export function getPostApiV1NexusEndpointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.nexus.endpoints.post>[0]
      options?: Parameters<typeof client.api.v1.nexus.endpoints.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NexusEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nexus.endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NexusEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.nexus.endpoints.post>[0]
          options?: Parameters<typeof client.api.v1.nexus.endpoints.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NexusEndpointsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1NexusEndpointsIdQueryKey(
  params: Parameters<typeof client.api.v1.nexus.endpoints>[0],
) {
  return ['api', '/api/v1/nexus/endpoints/{id}', params] as const
}

export function getApiV1NexusEndpointsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nexus.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NexusEndpointsIdQueryKey>
  >({
    queryKey: getApiV1NexusEndpointsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.nexus
        .endpoints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1NexusEndpointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.nexus.endpoints>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NexusEndpointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NexusEndpointsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteApiV1NexusEndpointsIdMutationKey() {
  return ['api', '/api/v1/nexus/endpoints/{id}', 'DELETE'] as const
}

export function getDeleteApiV1NexusEndpointsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.nexus.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NexusEndpointsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nexus.endpoints(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiV1NexusEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.nexus.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1NexusEndpointsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiV1NexusEndpointsIdUpdateMutationKey() {
  return ['api', '/api/v1/nexus/endpoints/{id}/update', 'POST'] as const
}

export function getPostApiV1NexusEndpointsIdUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.nexus.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NexusEndpointsIdUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nexus.endpoints(params).update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiV1NexusEndpointsIdUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.nexus.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1NexusEndpointsIdUpdateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiV1SystemInfoQueryKey() {
  return ['api', '/api/v1/system-info'] as const
}

export function getApiV1SystemInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['system-info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SystemInfoQueryKey>
  >({
    queryKey: getApiV1SystemInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['system-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiV1SystemInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['system-info']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SystemInfoQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getClusterQueryKey() {
  return ['cluster', '/cluster'] as const
}

export function getClusterQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.get>>['error'], null>,
>(options?: Parameters<typeof client.cluster.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClusterQueryKey>
  >({
    queryKey: getClusterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cluster.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCluster<
  TData = Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cluster.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClusterQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getClusterNamespacesQueryKey(
  options?: Parameters<typeof client.cluster.namespaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cluster', '/cluster/namespaces', keyArgs] as const
}

export function getClusterNamespacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cluster.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.namespaces.get>>['error'], null>,
>(options?: Parameters<typeof client.cluster.namespaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cluster.namespaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClusterNamespacesQueryKey>
  >({
    queryKey: getClusterNamespacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cluster.namespaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectClusterNamespaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.cluster.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.namespaces.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cluster.namespaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cluster.namespaces.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClusterNamespacesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostClusterNamespacesMutationKey() {
  return ['cluster', '/cluster/namespaces', 'POST'] as const
}

export function getPostClusterNamespacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.namespaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cluster.namespaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cluster.namespaces.post>[0]
      options?: Parameters<typeof client.cluster.namespaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterNamespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cluster.namespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostClusterNamespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.namespaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.cluster.namespaces.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.cluster.namespaces.post>[0]
          options?: Parameters<typeof client.cluster.namespaces.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClusterNamespacesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getClusterNamespacesNamespaceQueryKey(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.cluster.namespaces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cluster', '/cluster/namespaces/{namespace}', params, keyArgs] as const
}

export function getClusterNamespacesNamespaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.cluster.namespaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClusterNamespacesNamespaceQueryKey>
  >({
    queryKey: getClusterNamespacesNamespaceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cluster
        .namespaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectClusterNamespacesNamespace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cluster.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNamespacesNamespaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cluster.namespaces>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClusterNamespacesNamespaceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getClusterNamespacesNamespaceSearchAttributesQueryKey(
  params: Parameters<typeof client.cluster.namespaces>[0],
) {
  return ['cluster', '/cluster/namespaces/{namespace}/search-attributes', params] as const
}

export function getClusterNamespacesNamespaceSearchAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClusterNamespacesNamespaceSearchAttributesQueryKey>
  >({
    queryKey: getClusterNamespacesNamespaceSearchAttributesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cluster
        .namespaces(params)
        ['search-attributes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectClusterNamespacesNamespaceSearchAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cluster.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNamespacesNamespaceSearchAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClusterNamespacesNamespaceSearchAttributesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostClusterNamespacesNamespaceUpdateMutationKey() {
  return ['cluster', '/cluster/namespaces/{namespace}/update', 'POST'] as const
}

export function getPostClusterNamespacesNamespaceUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cluster.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterNamespacesNamespaceUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cluster.namespaces(params).update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostClusterNamespacesNamespaceUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cluster.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[0]
          options?: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClusterNamespacesNamespaceUpdateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getClusterNexusEndpointsQueryKey(
  options?: Parameters<typeof client.cluster.nexus.endpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cluster', '/cluster/nexus/endpoints', keyArgs] as const
}

export function getClusterNexusEndpointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>['error'], null>,
>(options?: Parameters<typeof client.cluster.nexus.endpoints.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClusterNexusEndpointsQueryKey>
  >({
    queryKey: getClusterNexusEndpointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cluster.nexus.endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectClusterNexusEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNexusEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cluster.nexus.endpoints.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClusterNexusEndpointsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostClusterNexusEndpointsMutationKey() {
  return ['cluster', '/cluster/nexus/endpoints', 'POST'] as const
}

export function getPostClusterNexusEndpointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.nexus.endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.cluster.nexus.endpoints.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.cluster.nexus.endpoints.post>[0]
      options?: Parameters<typeof client.cluster.nexus.endpoints.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterNexusEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cluster.nexus.endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostClusterNexusEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.nexus.endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.cluster.nexus.endpoints.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.cluster.nexus.endpoints.post>[0]
          options?: Parameters<typeof client.cluster.nexus.endpoints.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClusterNexusEndpointsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getClusterNexusEndpointsIdQueryKey(
  params: Parameters<typeof client.cluster.nexus.endpoints>[0],
) {
  return ['cluster', '/cluster/nexus/endpoints/{id}', params] as const
}

export function getClusterNexusEndpointsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.nexus.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClusterNexusEndpointsIdQueryKey>
  >({
    queryKey: getClusterNexusEndpointsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cluster.nexus
        .endpoints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectClusterNexusEndpointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cluster.nexus.endpoints>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterNexusEndpointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClusterNexusEndpointsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteClusterNexusEndpointsIdMutationKey() {
  return ['cluster', '/cluster/nexus/endpoints/{id}', 'DELETE'] as const
}

export function getDeleteClusterNexusEndpointsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cluster.nexus.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClusterNexusEndpointsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cluster.nexus.endpoints(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteClusterNexusEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cluster.nexus.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteClusterNexusEndpointsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostClusterNexusEndpointsIdUpdateMutationKey() {
  return ['cluster', '/cluster/nexus/endpoints/{id}/update', 'POST'] as const
}

export function getPostClusterNexusEndpointsIdUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cluster.nexus.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterNexusEndpointsIdUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cluster.nexus
        .endpoints(params)
        .update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostClusterNexusEndpointsIdUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cluster.nexus.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClusterNexusEndpointsIdUpdateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceActivitiesQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/activities', params, keyArgs] as const
}

export function getNamespacesNamespaceActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['activities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceActivitiesQueryKey>
  >({
    queryKey: getNamespacesNamespaceActivitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['activities']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceActivitiesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesDeprecatedPauseMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities-deprecated/pause', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesDeprecatedPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesDeprecatedPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activities-deprecated'].pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesDeprecatedPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivitiesDeprecatedPauseMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesDeprecatedResetMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities-deprecated/reset', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesDeprecatedResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesDeprecatedResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activities-deprecated'].reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesDeprecatedReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivitiesDeprecatedResetMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesDeprecatedUnpauseMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities-deprecated/unpause', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesDeprecatedUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesDeprecatedUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activities-deprecated'].unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesDeprecatedUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivitiesDeprecatedUnpauseMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities-deprecated/update-options',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activities-deprecated']['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesDeprecatedUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.namespaces
              >['activities-deprecated']['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceActivitiesDeprecatedUpdateOptionsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceActivitiesActivityIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceActivitiesActivityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceActivitiesActivityIdQueryKey>
  >({
    queryKey: getNamespacesNamespaceActivitiesActivityIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceActivitiesActivityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceActivitiesActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceActivitiesActivityIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesActivityIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesActivityIdCancelMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/cancel', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesActivityIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesActivityIdCompleteMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/complete', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesActivityIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdCompleteMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesActivityIdFailMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/fail', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdFailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdFailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .fail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesActivityIdFail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdFailMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesActivityIdHeartbeatMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/heartbeat',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .heartbeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesActivityIdHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdHeartbeatMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceActivitiesActivityIdOutcomeQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/outcome',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceActivitiesActivityIdOutcomeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceActivitiesActivityIdOutcomeQueryKey>
  >({
    queryKey: getNamespacesNamespaceActivitiesActivityIdOutcomeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .outcome.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceActivitiesActivityIdOutcome<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceActivitiesActivityIdOutcomeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceActivitiesActivityIdOutcomeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesActivityIdPauseMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/pause', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesActivityIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdPauseMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesActivityIdResetMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/reset', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesActivityIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdResetMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/resolve-as-canceled',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.namespaces>['activities']
          >['resolve-as-canceled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        ['resolve-as-canceled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesActivityIdResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['activities']
              >['resolve-as-canceled']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['activities']
            >['resolve-as-canceled']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['activities']
            >['resolve-as-canceled']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceActivitiesActivityIdResolveAsCanceledMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesActivityIdTerminateMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/terminate',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesActivityIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdTerminateMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesActivityIdUnpauseMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/unpause', 'POST'] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesActivityIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivitiesActivityIdUnpauseMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/update-options',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .activities(params2)
        ['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivitiesActivityIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['activities']
              >['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceActivitiesActivityIdUpdateOptionsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivityCompleteMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activity-complete', 'POST'] as const
}

export function getPostNamespacesNamespaceActivityCompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['activity-complete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.namespaces>['activity-complete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivityCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activity-complete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivityComplete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-complete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.namespaces>['activity-complete']['post']>[0]
          options?: Parameters<ReturnType<typeof client.namespaces>['activity-complete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivityCompleteMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceActivityCountQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['activity-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/activity-count', params, keyArgs] as const
}

export function getNamespacesNamespaceActivityCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['activity-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceActivityCountQueryKey>
  >({
    queryKey: getNamespacesNamespaceActivityCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activity-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceActivityCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceActivityCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['activity-count']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceActivityCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceActivityFailMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activity-fail', 'POST'] as const
}

export function getPostNamespacesNamespaceActivityFailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-fail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-fail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[0]
      options?: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivityFailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.namespaces(params)['activity-fail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivityFail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-fail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-fail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[0]
          options?: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivityFailMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivityHeartbeatMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activity-heartbeat', 'POST'] as const
}

export function getPostNamespacesNamespaceActivityHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>[0]
      options?: Parameters<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivityHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activity-heartbeat'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivityHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['activity-heartbeat']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivityHeartbeatMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceActivityResolveAsCanceledMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/activity-resolve-as-canceled', 'POST'] as const
}

export function getPostNamespacesNamespaceActivityResolveAsCanceledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceActivityResolveAsCanceledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['activity-resolve-as-canceled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceActivityResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceActivityResolveAsCanceledMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceArchivedWorkflowsQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['archived-workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/archived-workflows', params, keyArgs] as const
}

export function getNamespacesNamespaceArchivedWorkflowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['archived-workflows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceArchivedWorkflowsQueryKey>
  >({
    queryKey: getNamespacesNamespaceArchivedWorkflowsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['archived-workflows'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceArchivedWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceArchivedWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['archived-workflows']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceArchivedWorkflowsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getNamespacesNamespaceBatchOperationsQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['batch-operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/batch-operations', params, keyArgs] as const
}

export function getNamespacesNamespaceBatchOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['batch-operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceBatchOperationsQueryKey>
  >({
    queryKey: getNamespacesNamespaceBatchOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['batch-operations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceBatchOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceBatchOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['batch-operations']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceBatchOperationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNamespacesNamespaceBatchOperationsJobIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/batch-operations/{jobId}',
    params,
    params2,
  ] as const
}

export function getNamespacesNamespaceBatchOperationsJobIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceBatchOperationsJobIdQueryKey>
  >({
    queryKey: getNamespacesNamespaceBatchOperationsJobIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['batch-operations'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceBatchOperationsJobId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceBatchOperationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceBatchOperationsJobIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceBatchOperationsJobIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/batch-operations/{jobId}', 'POST'] as const
}

export function getPostNamespacesNamespaceBatchOperationsJobIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceBatchOperationsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['batch-operations'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceBatchOperationsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceBatchOperationsJobIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceBatchOperationsJobIdStopMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/batch-operations/{jobId}/stop', 'POST'] as const
}

export function getPostNamespacesNamespaceBatchOperationsJobIdStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceBatchOperationsJobIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['batch-operations'](params2)
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceBatchOperationsJobIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceBatchOperationsJobIdStopMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/current-deployment/{deployment.series_name}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['current-deployment'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceCurrentDeploymentDeploymentSeriesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceCurrentDeploymentSeriesNameQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/current-deployment/{seriesName}',
    params,
    params2,
  ] as const
}

export function getNamespacesNamespaceCurrentDeploymentSeriesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceCurrentDeploymentSeriesNameQueryKey>
  >({
    queryKey: getNamespacesNamespaceCurrentDeploymentSeriesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['current-deployment'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceCurrentDeploymentSeriesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceCurrentDeploymentSeriesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceCurrentDeploymentSeriesNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getNamespacesNamespaceDeploymentsQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/deployments', params, keyArgs] as const
}

export function getNamespacesNamespaceDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceDeploymentsQueryKey>
  >({
    queryKey: getNamespacesNamespaceDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['deployments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceDeploymentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey
    >
  >({
    queryKey: getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .deployments(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.namespaces>['deployments']>
    >['reachability']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}/reachability',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['deployments']>
        >['reachability']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.namespaces>['deployments']>
    >['reachability']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['deployments']>
          >['reachability']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey
    >
  >({
    queryKey:
      getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .deployments(params2)(params3)
        .reachability.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['deployments']>
        >['reachability']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['deployments']>
              >['reachability']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['deployments']>
      >['reachability']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getNamespacesNamespaceNexusOperationCountQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/nexus-operation-count', params, keyArgs] as const
}

export function getNamespacesNamespaceNexusOperationCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceNexusOperationCountQueryKey>
  >({
    queryKey: getNamespacesNamespaceNexusOperationCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operation-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceNexusOperationCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceNexusOperationCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceNexusOperationCountQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getNamespacesNamespaceNexusOperationsQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/nexus-operations', params, keyArgs] as const
}

export function getNamespacesNamespaceNexusOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceNexusOperationsQueryKey>
  >({
    queryKey: getNamespacesNamespaceNexusOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceNexusOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceNexusOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceNexusOperationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNamespacesNamespaceNexusOperationsOperationIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/nexus-operations/{operationId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceNexusOperationsOperationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceNexusOperationsOperationIdQueryKey>
  >({
    queryKey: getNamespacesNamespaceNexusOperationsOperationIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operations'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceNexusOperationsOperationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceNexusOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceNexusOperationsOperationIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/nexus-operations/{operationId}', 'POST'] as const
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceNexusOperationsOperationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operations'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceNexusOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceNexusOperationsOperationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdCancelMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/nexus-operations/{operationId}/cancel',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceNexusOperationsOperationIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operations'](params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceNexusOperationsOperationIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceNexusOperationsOperationIdCancelMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceNexusOperationsOperationIdPollQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/nexus-operations/{operationId}/poll',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceNexusOperationsOperationIdPollQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceNexusOperationsOperationIdPollQueryKey>
  >({
    queryKey: getNamespacesNamespaceNexusOperationsOperationIdPollQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operations'](params2)
        .poll.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceNexusOperationsOperationIdPoll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceNexusOperationsOperationIdPollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceNexusOperationsOperationIdPollQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdTerminateMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/nexus-operations/{operationId}/terminate',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceNexusOperationsOperationIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['nexus-operations'](params2)
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceNexusOperationsOperationIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['nexus-operations']
              >['terminate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['nexus-operations']
            >['terminate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['nexus-operations']
            >['terminate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceNexusOperationsOperationIdTerminateMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceScheduleCountQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['schedule-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/schedule-count', params, keyArgs] as const
}

export function getNamespacesNamespaceScheduleCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['schedule-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceScheduleCountQueryKey>
  >({
    queryKey: getNamespacesNamespaceScheduleCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['schedule-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceScheduleCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceScheduleCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['schedule-count']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceScheduleCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNamespacesNamespaceSchedulesQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/schedules', params, keyArgs] as const
}

export function getNamespacesNamespaceSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['schedules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceSchedulesQueryKey>
  >({
    queryKey: getNamespacesNamespaceSchedulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .schedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['schedules']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceSchedulesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNamespacesNamespaceSchedulesScheduleIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
) {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}', params, params2] as const
}

export function getNamespacesNamespaceSchedulesScheduleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceSchedulesScheduleIdQueryKey>
  >({
    queryKey: getNamespacesNamespaceSchedulesScheduleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .schedules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceSchedulesScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceSchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceSchedulesScheduleIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceSchedulesScheduleIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}', 'POST'] as const
}

export function getPostNamespacesNamespaceSchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceSchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.namespaces(params).schedules(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceSchedulesScheduleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteNamespacesNamespaceSchedulesScheduleIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}', 'DELETE'] as const
}

export function getDeleteNamespacesNamespaceSchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNamespacesNamespaceSchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .schedules(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteNamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNamespacesNamespaceSchedulesScheduleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/schedules/{scheduleId}/matching-times',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey>
  >({
    queryKey: getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .schedules(params2)
        ['matching-times'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceSchedulesScheduleIdMatchingTimes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceSchedulesScheduleIdMatchingTimesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceSchedulesScheduleIdPatchMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}/patch', 'POST'] as const
}

export function getPostNamespacesNamespaceSchedulesScheduleIdPatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceSchedulesScheduleIdPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .schedules(params2)
        .patch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceSchedulesScheduleIdPatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceSchedulesScheduleIdPatchMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceSchedulesScheduleIdUpdateMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}/update', 'POST'] as const
}

export function getPostNamespacesNamespaceSchedulesScheduleIdUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceSchedulesScheduleIdUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .schedules(params2)
        .update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceSchedulesScheduleIdUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceSchedulesScheduleIdUpdateMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/task-queues/{taskQueue}/update-config',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['task-queues'](params2)
        ['update-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceTaskQueuesTaskQueueUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['task-queues']
              >['update-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.namespaces>['task-queues']
    >['worker-build-id-compatibility']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/task-queues/{taskQueue}/worker-build-id-compatibility',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.namespaces>['task-queues']
    >['worker-build-id-compatibility']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.namespaces>['task-queues']
          >['worker-build-id-compatibility']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey>
  >({
    queryKey: getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['task-queues'](params2)
        ['worker-build-id-compatibility'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['task-queues']
              >['worker-build-id-compatibility']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.namespaces>['task-queues']
      >['worker-build-id-compatibility']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/task-queues/{taskQueue}/worker-versioning-rules',
    params,
    params2,
  ] as const
}

export function getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.namespaces>['task-queues']
    >['worker-versioning-rules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.namespaces>['task-queues']
          >['worker-versioning-rules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey>
  >({
    queryKey: getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['task-queues'](params2)
        ['worker-versioning-rules'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['task-queues']
              >['worker-versioning-rules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.namespaces>['task-queues']
      >['worker-versioning-rules']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getNamespacesNamespaceTaskQueuesTaskQueueNameQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/task-queues/{task_queue.name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceTaskQueuesTaskQueueNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceTaskQueuesTaskQueueNameQueryKey>
  >({
    queryKey: getNamespacesNamespaceTaskQueuesTaskQueueNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['task-queues'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceTaskQueuesTaskQueueName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceTaskQueuesTaskQueueNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceTaskQueuesTaskQueueNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployment-versions'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey
    >
  >({
    queryKey:
      getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
    'DELETE',
  ] as const
}

export function getDeleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-compute-config',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['update-compute-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        ['update-compute-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['update-compute-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['update-compute-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['update-compute-config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-metadata',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['update-metadata']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        ['update-metadata'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['update-metadata']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['update-metadata']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['update-metadata']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/validate-compute-config',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['validate-compute-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployment-versions'](params2)(params3)
        ['validate-compute-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['validate-compute-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['validate-compute-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['validate-compute-config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceWorkerDeploymentsQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/worker-deployments', params, keyArgs] as const
}

export function getNamespacesNamespaceWorkerDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkerDeploymentsQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkerDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceWorkerDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkerDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceWorkerDeploymentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}',
    params,
    params2,
  ] as const
}

export function getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceWorkerDeploymentsDeploymentName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceWorkerDeploymentsDeploymentNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}',
    'DELETE',
  ] as const
}

export function getDeleteNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteNamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteNamespacesNamespaceWorkerDeploymentsDeploymentNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}/set-current-version',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-current-version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'](params2)
        ['set-current-version'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['worker-deployments']
              >['set-current-version']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-current-version']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-current-version']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}/set-manager',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-manager']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-manager']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-manager']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-manager']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'](params2)
        ['set-manager'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-manager']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['worker-deployments']
              >['set-manager']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-manager']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-manager']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}/set-ramping-version',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-ramping-version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-deployments'](params2)
        ['set-ramping-version'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['worker-deployments']
              >['set-ramping-version']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-ramping-version']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-ramping-version']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceWorkerTaskReachabilityQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-task-reachability',
    params,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceWorkerTaskReachabilityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkerTaskReachabilityQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkerTaskReachabilityQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['worker-task-reachability'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceWorkerTaskReachability<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkerTaskReachabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceWorkerTaskReachabilityQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getNamespacesNamespaceWorkersQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/workers', params, keyArgs] as const
}

export function getNamespacesNamespaceWorkersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkersQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .workers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceWorkers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['workers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceWorkersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workers']['describe']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/workers/describe/{workerInstanceKey}',
    params,
    params2,
  ] as const
}

export function getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workers']['describe']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .workers.describe(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceWorkersDescribeWorkerInstanceKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workers']['describe']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceWorkersFetchConfigMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workers/fetch-config', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkersFetchConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkersFetchConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workers['fetch-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkersFetchConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceWorkersFetchConfigMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkersHeartbeatMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workers/heartbeat', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkersHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>[0]
      options?: Parameters<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkersHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.namespaces(params).workers.heartbeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkersHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceWorkersHeartbeatMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkersUpdateConfigMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workers/update-config', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkersUpdateConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['update-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['update-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['workers']['update-config']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.namespaces>['workers']['update-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkersUpdateConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workers['update-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkersUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['update-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.namespaces>['workers']['update-config']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.namespaces>['workers']['update-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.namespaces>['workers']['update-config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceWorkersUpdateConfigMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceWorkflowCountQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflow-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/workflow-count', params, keyArgs] as const
}

export function getNamespacesNamespaceWorkflowCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflow-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowCountQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['workflow-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceWorkflowCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['workflow-count']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceWorkflowCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNamespacesNamespaceWorkflowRulesQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/workflow-rules', params, keyArgs] as const
}

export function getNamespacesNamespaceWorkflowRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowRulesQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowRulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['workflow-rules'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceWorkflowRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceWorkflowRulesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowRulesMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workflow-rules', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkflowRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.namespaces(params)['workflow-rules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[0]
          options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceWorkflowRulesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceWorkflowRulesRuleIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
) {
  return ['namespaces', '/namespaces/{namespace}/workflow-rules/{ruleId}', params, params2] as const
}

export function getNamespacesNamespaceWorkflowRulesRuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowRulesRuleIdQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowRulesRuleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        ['workflow-rules'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceWorkflowRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceWorkflowRulesRuleIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteNamespacesNamespaceWorkflowRulesRuleIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workflow-rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteNamespacesNamespaceWorkflowRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNamespacesNamespaceWorkflowRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        ['workflow-rules'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteNamespacesNamespaceWorkflowRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNamespacesNamespaceWorkflowRulesRuleIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNamespacesNamespaceWorkflowsQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/workflows', params, keyArgs] as const
}

export function getNamespacesNamespaceWorkflowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowsQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespaces>['workflows']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceWorkflowsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceWorkflowsExecutionWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}/history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceWorkflowsExecutionWorkflowIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}/history-reverse',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey>
  >({
    queryKey: getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        ['history-reverse'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['workflows']
              >['history-reverse']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}/query/{query.query_type}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .query(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}/trigger-rule',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        ['trigger-rule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workflows/{workflowId}', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.namespaces(params).workflows(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceWorkflowsWorkflowIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/complete',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['complete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['complete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['complete']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/fail',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['fail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['fail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['fail']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['fail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .fail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['fail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['fail']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['fail']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['fail']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/heartbeat',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['heartbeat']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .heartbeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['heartbeat']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['heartbeat']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['heartbeat']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/pause',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['pause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['pause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['pause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/reset',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['reset']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/resolve-as-canceled',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['resolve-as-canceled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        ['resolve-as-canceled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['resolve-as-canceled']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['resolve-as-canceled']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['resolve-as-canceled']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/unpause',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['unpause']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['unpause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/update-options',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .activities(params3)
        ['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['update-options']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdPauseMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workflows/{workflowId}/pause', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsWorkflowIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceWorkflowsWorkflowIdPauseMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/signal-with-start/{signalName}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        ['signal-with-start'](params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationKey() {
  return ['namespaces', '/namespaces/{namespace}/workflows/{workflowId}/unpause', 'POST'] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .unpause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNamespacesNamespaceWorkflowsWorkflowIdUnpauseMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/cancel',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/reset',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/signal/{signalName}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .signal(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/terminate',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update-options',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        ['update-options'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.namespaces>['workflows']
              >['update-options']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update/{request.input.name}',
    'POST',
  ] as const
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .namespaces(params)
        .workflows(params2)
        .update(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.namespaces>[0],
  params2: () => Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSystemInfoQueryKey() {
  return ['system-info', '/system-info'] as const
}

export function getSystemInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['system-info']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['system-info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['system-info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemInfoQueryKey>
  >({
    queryKey: getSystemInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['system-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSystemInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['system-info']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['system-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-info']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemInfoQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
