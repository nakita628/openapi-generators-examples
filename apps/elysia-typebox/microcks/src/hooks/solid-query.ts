import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getArtifactKey() {
  return ['artifact'] as const
}

export function getExportKey() {
  return ['export'] as const
}

export function getFeaturesKey() {
  return ['features'] as const
}

export function getImportKey() {
  return ['import'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getKeycloakKey() {
  return ['keycloak'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getResourcesKey() {
  return ['resources'] as const
}

export function getSecretsKey() {
  return ['secrets'] as const
}

export function getServicesKey() {
  return ['services'] as const
}

export function getTestsKey() {
  return ['tests'] as const
}

export function getServicesQueryKey(options?: Parameters<typeof client.services.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services', keyArgs] as const
}

export function getServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(options?: Parameters<typeof client.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicesQueryKey>
  >({
    queryKey: getServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServices<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTestsMutationKey() {
  return ['tests', '/tests', 'POST'] as const
}

export function getPostTestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tests.post>[0]
      options?: Parameters<typeof client.tests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTests<
  TError = Exclude<Awaited<ReturnType<typeof client.tests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tests.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tests.post>[0]
            options?: Parameters<typeof client.tests.post>[1]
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
    const mutationDefaults = getPostTestsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getServicesCountQueryKey() {
  return ['services', '/services/count'] as const
}

export function getServicesCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.services.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.count.get>>['error'], null>,
>(options?: Parameters<typeof client.services.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.services.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicesCountQueryKey>
  >({
    queryKey: getServicesCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.services.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServicesCount<
  TData = Extract<Awaited<ReturnType<typeof client.services.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.services.count.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServicesCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicesCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.jobs.post>[0]
            options?: Parameters<typeof client.jobs.post>[1]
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
    const mutationDefaults = getPostJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getJobsIdQueryKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{id}', params] as const
}

export function getJobsIdQueryOptions<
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
    ReturnType<typeof getJobsIdQueryKey>
  >({
    queryKey: getJobsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getJobsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJobsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostJobsIdMutationKey() {
  return ['jobs', '/jobs/{id}', 'POST'] as const
}

export function getPostJobsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jobs>['post']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJobsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.jobs>['post']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['post']>[1]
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
    const mutationDefaults = getPostJobsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteJobsIdMutationKey() {
  return ['jobs', '/jobs/{id}', 'DELETE'] as const
}

export function getDeleteJobsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteJobsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteJobsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['delete']>[1]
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
    const mutationDefaults = getDeleteJobsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutJobsIdActivateMutationKey() {
  return ['jobs', '/jobs/{id}/activate', 'PUT'] as const
}

export function getPutJobsIdActivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['activate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['activate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobs>['activate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['activate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutJobsIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).activate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutJobsIdActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['activate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['activate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.jobs>['activate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['activate']['put']>[1]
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
    const mutationDefaults = getPutJobsIdActivateMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutJobsIdStartMutationKey() {
  return ['jobs', '/jobs/{id}/start', 'PUT'] as const
}

export function getPutJobsIdStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['start']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['start']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobs>['start']['put']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['start']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutJobsIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).start.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutJobsIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['start']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['start']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.jobs>['start']['put']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['start']['put']>[1]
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
    const mutationDefaults = getPutJobsIdStartMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutJobsIdStopMutationKey() {
  return ['jobs', '/jobs/{id}/stop', 'PUT'] as const
}

export function getPutJobsIdStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['stop']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['stop']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobs>['stop']['put']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['stop']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutJobsIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).stop.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutJobsIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['stop']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['stop']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.jobs>['stop']['put']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['stop']['put']>[1]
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
    const mutationDefaults = getPutJobsIdStopMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getServicesIdQueryKey(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{id}', params, keyArgs] as const
}

export function getServicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesIdQueryKey>
  >({
    queryKey: getServicesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createServicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteServicesIdMutationKey() {
  return ['services', '/services/{id}', 'DELETE'] as const
}

export function getDeleteServicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.services>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.services>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.services>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.services>['delete']>[1]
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
    const mutationDefaults = getDeleteServicesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostArtifactUploadMutationKey() {
  return ['artifact', '/artifact/upload', 'POST'] as const
}

export function getPostArtifactUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.artifact.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.artifact.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.artifact.upload.post>[0]
      options: Parameters<typeof client.artifact.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostArtifactUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.artifact.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostArtifactUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.artifact.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.artifact.upload.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.artifact.upload.post>[0]
            options: Parameters<typeof client.artifact.upload.post>[1]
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
    const mutationDefaults = getPostArtifactUploadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getJobsCountQueryKey() {
  return ['jobs', '/jobs/count'] as const
}

export function getJobsCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.count.get>>['error'], null>,
>(options?: Parameters<typeof client.jobs.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsCountQueryKey>
  >({
    queryKey: getJobsCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jobs.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createJobsCount<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.count.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getJobsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJobsCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSecretsQueryKey(options?: Parameters<typeof client.secrets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['secrets', '/secrets', keyArgs] as const
}

export function getSecretsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(options?: Parameters<typeof client.secrets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsQueryKey>
  >({
    queryKey: getSecretsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSecrets<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSecretsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secrets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSecretsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSecretsMutationKey() {
  return ['secrets', '/secrets', 'POST'] as const
}

export function getPostSecretsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.secrets.post>[0]
      options?: Parameters<typeof client.secrets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.secrets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.secrets.post>[0]
            options?: Parameters<typeof client.secrets.post>[1]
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
    const mutationDefaults = getPostSecretsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSecretsIdQueryKey(params: Parameters<typeof client.secrets>[0]) {
  return ['secrets', '/secrets/{id}', params] as const
}

export function getSecretsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.secrets>[0],
  options?: Parameters<ReturnType<typeof client.secrets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsIdQueryKey>
  >({
    queryKey: getSecretsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .secrets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSecretsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.secrets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSecretsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.secrets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSecretsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutSecretsIdMutationKey() {
  return ['secrets', '/secrets/{id}', 'PUT'] as const
}

export function getPutSecretsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.secrets>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.secrets>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.secrets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.secrets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSecretsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSecretsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.secrets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.secrets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.secrets>['put']>[1]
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
    const mutationDefaults = getPutSecretsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSecretsIdMutationKey() {
  return ['secrets', '/secrets/{id}', 'DELETE'] as const
}

export function getDeleteSecretsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.secrets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.secrets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.secrets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSecretsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSecretsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.secrets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.secrets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.secrets>['delete']>[1]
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
    const mutationDefaults = getDeleteSecretsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSecretsCountQueryKey() {
  return ['secrets', '/secrets/count'] as const
}

export function getSecretsCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.count.get>>['error'], null>,
>(options?: Parameters<typeof client.secrets.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsCountQueryKey>
  >({
    queryKey: getSecretsCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secrets.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSecretsCount<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.secrets.count.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSecretsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secrets.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSecretsCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTestsServiceServiceIdQueryKey(
  params: Parameters<typeof client.tests.service>[0],
) {
  return ['tests', '/tests/service/{serviceId}', params] as const
}

export function getTestsServiceServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tests.service>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tests.service>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tests.service>[0],
  options?: Parameters<ReturnType<typeof client.tests.service>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tests.service>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestsServiceServiceIdQueryKey>
  >({
    queryKey: getTestsServiceServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tests
        .service(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTestsServiceServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tests.service>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tests.service>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tests.service>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tests.service>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTestsServiceServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tests.service>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTestsServiceServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTestsServiceServiceIdCountQueryKey(
  params: Parameters<typeof client.tests.service>[0],
) {
  return ['tests', '/tests/service/{serviceId}/count', params] as const
}

export function getTestsServiceServiceIdCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tests.service>['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tests.service>['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tests.service>[0],
  options?: Parameters<ReturnType<typeof client.tests.service>['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tests.service>['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestsServiceServiceIdCountQueryKey>
  >({
    queryKey: getTestsServiceServiceIdCountQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tests
        .service(params)
        .count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTestsServiceServiceIdCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tests.service>['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tests.service>['count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tests.service>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tests.service>['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTestsServiceServiceIdCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tests.service>['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTestsServiceServiceIdCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTestsIdQueryKey(params: Parameters<typeof client.tests>[0]) {
  return ['tests', '/tests/{id}', params] as const
}

export function getTestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tests>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tests>[0],
  options?: Parameters<ReturnType<typeof client.tests>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tests>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTestsIdQueryKey>
  >({
    queryKey: getTestsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tests>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tests>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTestsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tests>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTestsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getTestsIdMessagesTestCaseIdQueryKey(
  params: Parameters<typeof client.tests>[0],
  params2: Parameters<ReturnType<typeof client.tests>['messages']>[0],
) {
  return ['tests', '/tests/{id}/messages/{testCaseId}', params, params2] as const
}

export function getTestsIdMessagesTestCaseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tests>['messages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tests>['messages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tests>[0],
  params2: Parameters<ReturnType<typeof client.tests>['messages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tests>['messages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tests>['messages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestsIdMessagesTestCaseIdQueryKey>
  >({
    queryKey: getTestsIdMessagesTestCaseIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tests(params)
        .messages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTestsIdMessagesTestCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tests>['messages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tests>['messages']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tests>[0],
  params2: () => Parameters<ReturnType<typeof client.tests>['messages']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tests>['messages']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTestsIdMessagesTestCaseIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tests>['messages']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTestsIdMessagesTestCaseIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostTestsIdTestCaseResultMutationKey() {
  return ['tests', '/tests/{id}/testCaseResult', 'POST'] as const
}

export function getPostTestsIdTestCaseResultMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tests>['testCaseResult']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tests>['testCaseResult']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tests>['testCaseResult']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tests>['testCaseResult']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestsIdTestCaseResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tests(params).testCaseResult.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTestsIdTestCaseResult<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tests>['testCaseResult']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tests>['testCaseResult']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tests>['testCaseResult']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tests>['testCaseResult']['post']>[1]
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
    const mutationDefaults = getPostTestsIdTestCaseResultMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getKeycloakConfigQueryKey() {
  return ['keycloak', '/keycloak/config'] as const
}

export function getKeycloakConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.keycloak.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keycloak.config.get>>['error'], null>,
>(options?: Parameters<typeof client.keycloak.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.keycloak.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeycloakConfigQueryKey>
  >({
    queryKey: getKeycloakConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.keycloak.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKeycloakConfig<
  TData = Extract<Awaited<ReturnType<typeof client.keycloak.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keycloak.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.keycloak.config.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getKeycloakConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keycloak.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeycloakConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutServicesIdOperationMutationKey() {
  return ['services', '/services/{id}/operation', 'PUT'] as const
}

export function getPutServicesIdOperationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['operation']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['operation']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['operation']['put']>[0]
      options: Parameters<ReturnType<typeof client.services>['operation']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServicesIdOperationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).operation.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutServicesIdOperation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['operation']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['operation']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.services>['operation']['put']>[0]
            options: Parameters<ReturnType<typeof client.services>['operation']['put']>[1]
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
    const mutationDefaults = getPutServicesIdOperationMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutServicesIdMetadataMutationKey() {
  return ['services', '/services/{id}/metadata', 'PUT'] as const
}

export function getPutServicesIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['metadata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['metadata']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['metadata']['put']>[0]
      options?: Parameters<ReturnType<typeof client.services>['metadata']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServicesIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).metadata.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutServicesIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['metadata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['metadata']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.services>['metadata']['put']>[0]
            options?: Parameters<ReturnType<typeof client.services>['metadata']['put']>[1]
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
    const mutationDefaults = getPutServicesIdMetadataMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getServicesLabelsQueryKey() {
  return ['services', '/services/labels'] as const
}

export function getServicesLabelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.services.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.labels.get>>['error'], null>,
>(options?: Parameters<typeof client.services.labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.services.labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicesLabelsQueryKey>
  >({
    queryKey: getServicesLabelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.services.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServicesLabels<
  TData = Extract<Awaited<ReturnType<typeof client.services.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.labels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.services.labels.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServicesLabelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.labels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicesLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServicesSearchQueryKey(
  options: Parameters<typeof client.services.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/search', keyArgs] as const
}

export function getServicesSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.services.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.search.get>>['error'], null>,
>(options: Parameters<typeof client.services.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.services.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicesSearchQueryKey>
  >({
    queryKey: getServicesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.services.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServicesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.services.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.services.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServicesSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.services.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getServicesSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTestsIdEventsTestCaseIdQueryKey(
  params: Parameters<typeof client.tests>[0],
  params2: Parameters<ReturnType<typeof client.tests>['events']>[0],
) {
  return ['tests', '/tests/{id}/events/{testCaseId}', params, params2] as const
}

export function getTestsIdEventsTestCaseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tests>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tests>['events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tests>[0],
  params2: Parameters<ReturnType<typeof client.tests>['events']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tests>['events']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tests>['events']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestsIdEventsTestCaseIdQueryKey>
  >({
    queryKey: getTestsIdEventsTestCaseIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tests(params)
        .events(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTestsIdEventsTestCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tests>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tests>['events']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tests>[0],
  params2: () => Parameters<ReturnType<typeof client.tests>['events']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tests>['events']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTestsIdEventsTestCaseIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tests>['events']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTestsIdEventsTestCaseIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getResourcesNameQueryKey(params: Parameters<typeof client.resources>[0]) {
  return ['resources', '/resources/{name}', params] as const
}

export function getResourcesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesNameQueryKey>
  >({
    queryKey: getResourcesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .resources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createResourcesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.resources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getResourcesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getResourcesNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getResourcesServiceServiceIdQueryKey(
  params: Parameters<typeof client.resources.service>[0],
) {
  return ['resources', '/resources/service/{serviceId}', params] as const
}

export function getResourcesServiceServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.service>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.service>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.service>[0],
  options?: Parameters<ReturnType<typeof client.resources.service>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources.service>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesServiceServiceIdQueryKey>
  >({
    queryKey: getResourcesServiceServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources
        .service(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createResourcesServiceServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.service>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.service>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.resources.service>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.service>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getResourcesServiceServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.service>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getResourcesServiceServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFeaturesConfigQueryKey() {
  return ['features', '/features/config'] as const
}

export function getFeaturesConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.features.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.features.config.get>>['error'], null>,
>(options?: Parameters<typeof client.features.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.features.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeaturesConfigQueryKey>
  >({
    queryKey: getFeaturesConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.features.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFeaturesConfig<
  TData = Extract<Awaited<ReturnType<typeof client.features.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.features.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.features.config.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFeaturesConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.features.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFeaturesConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostImportMutationKey() {
  return ['import', '/import', 'POST'] as const
}

export function getPostImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.import.post>[0]
      options?: Parameters<typeof client.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostImport<
  TError = Exclude<Awaited<ReturnType<typeof client.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.import.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.import.post>[0]
            options?: Parameters<typeof client.import.post>[1]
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
    const mutationDefaults = getPostImportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getExportQueryKey(options: Parameters<typeof client.export.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export', keyArgs] as const
}

export function getExportQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.export.get>>['error'], null>,
>(options: Parameters<typeof client.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExportQueryKey>
  >({
    queryKey: getExportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createExport<
  TData = Extract<Awaited<ReturnType<typeof client.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.export.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.export.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getExportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.export.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getExportQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsInvocationsGlobalQueryKey(
  options?: Parameters<typeof client.metrics.invocations.global.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/invocations/global', keyArgs] as const
}

export function getMetricsInvocationsGlobalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.invocations.global.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.invocations.global.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.metrics.invocations.global.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.metrics.invocations.global.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsInvocationsGlobalQueryKey>
  >({
    queryKey: getMetricsInvocationsGlobalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.invocations.global.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsInvocationsGlobal<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.invocations.global.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.invocations.global.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.invocations.global.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsInvocationsGlobalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.invocations.global.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsInvocationsGlobalQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsConformanceAggregateQueryKey() {
  return ['metrics', '/metrics/conformance/aggregate'] as const
}

export function getMetricsConformanceAggregateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.conformance.aggregate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.conformance.aggregate.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.metrics.conformance.aggregate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.metrics.conformance.aggregate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsConformanceAggregateQueryKey>
  >({
    queryKey: getMetricsConformanceAggregateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.conformance.aggregate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsConformanceAggregate<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.conformance.aggregate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.conformance.aggregate.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.conformance.aggregate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsConformanceAggregateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.conformance.aggregate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsConformanceAggregateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsConformanceServiceServiceIdQueryKey(
  params: Parameters<typeof client.metrics.conformance.service>[0],
) {
  return ['metrics', '/metrics/conformance/service/{serviceId}', params] as const
}

export function getMetricsConformanceServiceServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.conformance.service>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.conformance.service>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.conformance.service>[0],
  options?: Parameters<ReturnType<typeof client.metrics.conformance.service>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.conformance.service>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsConformanceServiceServiceIdQueryKey>
  >({
    queryKey: getMetricsConformanceServiceServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.conformance
        .service(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsConformanceServiceServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metrics.conformance.service>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.conformance.service>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metrics.conformance.service>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.conformance.service>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsConformanceServiceServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metrics.conformance.service>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsConformanceServiceServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMetricsInvocationsTopQueryKey(
  options?: Parameters<typeof client.metrics.invocations.top.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/invocations/top', keyArgs] as const
}

export function getMetricsInvocationsTopQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.invocations.top.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.invocations.top.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.invocations.top.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.metrics.invocations.top.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsInvocationsTopQueryKey>
  >({
    queryKey: getMetricsInvocationsTopQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.invocations.top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsInvocationsTop<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.invocations.top.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.invocations.top.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.invocations.top.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsInvocationsTopQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.invocations.top.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsInvocationsTopQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsInvocationsServiceNameServiceVersionQueryKey(
  params: Parameters<typeof client.metrics.invocations>[0],
  params2: Parameters<ReturnType<typeof client.metrics.invocations>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.metrics.invocations>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metrics',
    '/metrics/invocations/{serviceName}/{serviceVersion}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMetricsInvocationsServiceNameServiceVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metrics.invocations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metrics.invocations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.invocations>[0],
  params2: Parameters<ReturnType<typeof client.metrics.invocations>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.metrics.invocations>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.metrics.invocations>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsInvocationsServiceNameServiceVersionQueryKey>
  >({
    queryKey: getMetricsInvocationsServiceNameServiceVersionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics
        .invocations(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsInvocationsServiceNameServiceVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metrics.invocations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.metrics.invocations>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metrics.invocations>[0],
  params2: () => Parameters<ReturnType<typeof client.metrics.invocations>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.metrics.invocations>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsInvocationsServiceNameServiceVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.metrics.invocations>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsInvocationsServiceNameServiceVersionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getMetricsInvocationsGlobalLatestQueryKey(
  options?: Parameters<typeof client.metrics.invocations.global.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/invocations/global/latest', keyArgs] as const
}

export function getMetricsInvocationsGlobalLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.invocations.global.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.invocations.global.latest.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.metrics.invocations.global.latest.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.metrics.invocations.global.latest.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsInvocationsGlobalLatestQueryKey>
  >({
    queryKey: getMetricsInvocationsGlobalLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.invocations.global.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsInvocationsGlobalLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.invocations.global.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.invocations.global.latest.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.invocations.global.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsInvocationsGlobalLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.invocations.global.latest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsInvocationsGlobalLatestQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMetricsTestsLatestQueryKey(
  options?: Parameters<typeof client.metrics.tests.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/tests/latest', keyArgs] as const
}

export function getMetricsTestsLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.tests.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.tests.latest.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.tests.latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.tests.latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsTestsLatestQueryKey>
  >({
    queryKey: getMetricsTestsLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.tests.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetricsTestsLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.tests.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.tests.latest.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.tests.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsTestsLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.tests.latest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsTestsLatestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
