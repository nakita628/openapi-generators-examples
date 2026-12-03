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

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useClean<
  TData = Extract<Awaited<ReturnType<typeof client.clean.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clean.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clean.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCleanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clean.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCleanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClean<
  TData = Extract<Awaited<ReturnType<typeof client.clean.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clean.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clean.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCleanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clean.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCleanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useCleanScanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clean>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clean>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clean>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clean>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCleanScanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clean>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCleanScanIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCleanScanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clean>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clean>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clean>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clean>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCleanScanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clean>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCleanScanIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useGetfindingsScanId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getfindings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetfindingsScanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.getfindings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGetfindingsScanIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetfindingsScanId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getfindings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetfindingsScanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.getfindings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGetfindingsScanIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useLiveness<
  TData = Extract<Awaited<ReturnType<typeof client.liveness.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.liveness.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.liveness.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLivenessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.liveness.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLivenessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLiveness<
  TData = Extract<Awaited<ReturnType<typeof client.liveness.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.liveness.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.liveness.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLivenessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.liveness.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLivenessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useReadiness<
  TData = Extract<Awaited<ReturnType<typeof client.readiness.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.readiness.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.readiness.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReadinessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.readiness.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReadinessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReadiness<
  TData = Extract<Awaited<ReturnType<typeof client.readiness.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.readiness.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.readiness.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReadinessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.readiness.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReadinessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useReloadconfig<
  TData = Extract<Awaited<ReturnType<typeof client.reloadconfig.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reloadconfig.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reloadconfig.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReloadconfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reloadconfig.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReloadconfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReloadconfig<
  TData = Extract<Awaited<ReturnType<typeof client.reloadconfig.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reloadconfig.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reloadconfig.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReloadconfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reloadconfig.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReloadconfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostStartscan<
  TError = Exclude<Awaited<ReturnType<typeof client.startscan.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.startscan.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.startscan.post>[0]
          options?: Parameters<typeof client.startscan.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStartscanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useStatusScanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.status>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatusScanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatusScanIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatusScanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.status>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.status>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatusScanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatusScanIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useStopScanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stop>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stop>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stop>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stop>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStopScanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stop>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStopScanIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStopScanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stop>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stop>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stop>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stop>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStopScanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stop>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStopScanIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useStopscans<
  TData = Extract<Awaited<ReturnType<typeof client.stopscans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stopscans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stopscans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStopscansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stopscans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStopscansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStopscans<
  TData = Extract<Awaited<ReturnType<typeof client.stopscans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stopscans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stopscans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStopscansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stopscans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStopscansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTest<
  TData = Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.test.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.test.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTest<
  TData = Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.test.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.test.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.test.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
