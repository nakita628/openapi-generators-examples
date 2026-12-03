import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCleanKey() {
  return ['clean'] as const
}

export function getGetfindingsKey() {
  return ['getfindings'] as const
}

export function getInfoKey() {
  return ['info'] as const
}

export function getLivenessKey() {
  return ['liveness'] as const
}

export function getReadinessKey() {
  return ['readiness'] as const
}

export function getReloadconfigKey() {
  return ['reloadconfig'] as const
}

export function getStartscanKey() {
  return ['startscan'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getStopKey() {
  return ['stop'] as const
}

export function getStopscansKey() {
  return ['stopscans'] as const
}

export function getTestKey() {
  return ['test'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCleanQueryKey() {
  return ['clean', '/clean'] as const
}

export function getCleanQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clean.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clean.get>>['error'], null>,
>(options?: Parameters<typeof client.clean.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clean.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCleanQueryKey>
  >({
    queryKey: getCleanQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clean.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createClean<
  TData = Extract<Awaited<ReturnType<typeof client.clean.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clean.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.clean.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCleanQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clean.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCleanQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCleanScanIdQueryKey(params: Parameters<typeof client.clean>[0]) {
  return ['clean', '/clean/{scanId}', params] as const
}

export function getCleanScanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clean>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clean>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clean>[0],
  options?: Parameters<ReturnType<typeof client.clean>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.clean>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCleanScanIdQueryKey>
  >({
    queryKey: getCleanScanIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clean(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCleanScanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clean>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clean>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.clean>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clean>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCleanScanIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clean>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCleanScanIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getGetfindingsScanIdQueryKey(params: Parameters<typeof client.getfindings>[0]) {
  return ['getfindings', '/getfindings/{scanId}', params] as const
}

export function getGetfindingsScanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getfindings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getfindings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getfindings>[0],
  options?: Parameters<ReturnType<typeof client.getfindings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.getfindings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetfindingsScanIdQueryKey>
  >({
    queryKey: getGetfindingsScanIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .getfindings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGetfindingsScanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getfindings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getfindings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.getfindings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.getfindings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetfindingsScanIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.getfindings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGetfindingsScanIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getInfoQueryKey() {
  return ['info', '/info'] as const
}

export function getInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(options?: Parameters<typeof client.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoQueryKey>
  >({
    queryKey: getInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLivenessQueryKey() {
  return ['liveness', '/liveness'] as const
}

export function getLivenessQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.liveness.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.liveness.get>>['error'], null>,
>(options?: Parameters<typeof client.liveness.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.liveness.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLivenessQueryKey>
  >({
    queryKey: getLivenessQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.liveness.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLiveness<
  TData = Extract<Awaited<ReturnType<typeof client.liveness.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.liveness.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.liveness.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLivenessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.liveness.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLivenessQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReadinessQueryKey() {
  return ['readiness', '/readiness'] as const
}

export function getReadinessQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.readiness.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.readiness.get>>['error'], null>,
>(options?: Parameters<typeof client.readiness.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.readiness.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReadinessQueryKey>
  >({
    queryKey: getReadinessQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.readiness.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReadiness<
  TData = Extract<Awaited<ReturnType<typeof client.readiness.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.readiness.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.readiness.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReadinessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.readiness.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReadinessQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReloadconfigQueryKey() {
  return ['reloadconfig', '/reloadconfig'] as const
}

export function getReloadconfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reloadconfig.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reloadconfig.get>>['error'], null>,
>(options?: Parameters<typeof client.reloadconfig.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reloadconfig.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReloadconfigQueryKey>
  >({
    queryKey: getReloadconfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reloadconfig.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReloadconfig<
  TData = Extract<Awaited<ReturnType<typeof client.reloadconfig.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reloadconfig.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.reloadconfig.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReloadconfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reloadconfig.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReloadconfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostStartscanMutationKey() {
  return ['startscan', '/startscan', 'POST'] as const
}

export function getPostStartscanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.startscan.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.startscan.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.startscan.post>[0]
      options?: Parameters<typeof client.startscan.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartscanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.startscan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStartscan<
  TError = Exclude<Awaited<ReturnType<typeof client.startscan.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.startscan.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.startscan.post>[0]
            options?: Parameters<typeof client.startscan.post>[1]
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
    const mutationDefaults = getPostStartscanMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: Parameters<typeof client.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusQueryKey>
  >({
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStatusScanIdQueryKey(params: Parameters<typeof client.status>[0]) {
  return ['status', '/status/{scanId}', params] as const
}

export function getStatusScanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.status>[0],
  options?: Parameters<ReturnType<typeof client.status>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.status>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusScanIdQueryKey>
  >({
    queryKey: getStatusScanIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .status(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStatusScanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.status>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.status>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatusScanIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.status>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusScanIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStopScanIdQueryKey(params: Parameters<typeof client.stop>[0]) {
  return ['stop', '/stop/{scanId}', params] as const
}

export function getStopScanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stop>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stop>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stop>[0],
  options?: Parameters<ReturnType<typeof client.stop>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stop>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStopScanIdQueryKey>
  >({
    queryKey: getStopScanIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stop(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStopScanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stop>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stop>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.stop>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stop>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopScanIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stop>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStopScanIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStopscansQueryKey() {
  return ['stopscans', '/stopscans'] as const
}

export function getStopscansQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stopscans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stopscans.get>>['error'], null>,
>(options?: Parameters<typeof client.stopscans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stopscans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStopscansQueryKey>
  >({
    queryKey: getStopscansQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stopscans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStopscans<
  TData = Extract<Awaited<ReturnType<typeof client.stopscans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stopscans.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.stopscans.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStopscansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stopscans.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStopscansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTestQueryKey() {
  return ['test', '/test'] as const
}

export function getTestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.test.get>>['error'], null>,
>(options?: Parameters<typeof client.test.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTestQueryKey>
  >({
    queryKey: getTestQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.test.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTest<
  TData = Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.test.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.test.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
