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

export function getClusterKey() {
  return ['cluster'] as const
}

export function getGeocodeKey() {
  return ['geocode'] as const
}

export function getIsochroneKey() {
  return ['isochrone'] as const
}

export function getMatchKey() {
  return ['match'] as const
}

export function getMatrixKey() {
  return ['matrix'] as const
}

export function getRouteKey() {
  return ['route'] as const
}

export function getVrpKey() {
  return ['vrp'] as const
}

export function getPostClusterMutationKey() {
  return ['cluster', '/cluster', 'POST'] as const
}

export function getPostClusterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cluster.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cluster.post>[0]
      options?: Parameters<typeof client.cluster.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cluster.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCluster<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cluster.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.cluster.post>[0]
          options?: Parameters<typeof client.cluster.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostClusterCalculateMutationKey() {
  return ['cluster', '/cluster/calculate', 'POST'] as const
}

export function getPostClusterCalculateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.calculate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cluster.calculate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cluster.calculate.post>[0]
      options?: Parameters<typeof client.cluster.calculate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterCalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cluster.calculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClusterCalculate<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.calculate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cluster.calculate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.cluster.calculate.post>[0]
          options?: Parameters<typeof client.cluster.calculate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClusterCalculateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClusterSolutionJobIdQueryKey(
  params: Parameters<typeof client.cluster.solution>[0],
) {
  return ['cluster', '/cluster/solution/{jobId}', params] as const
}

export function getClusterSolutionJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.solution>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.solution>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.solution>[0],
  options?: Parameters<ReturnType<typeof client.cluster.solution>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cluster.solution>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClusterSolutionJobIdQueryKey>
  >({
    queryKey: getClusterSolutionJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cluster
        .solution(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClusterSolutionJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.solution>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.solution>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.solution>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.solution>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterSolutionJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cluster.solution>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClusterSolutionJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClusterSolutionJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cluster.solution>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.solution>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.solution>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cluster.solution>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClusterSolutionJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cluster.solution>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClusterSolutionJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGeocodeQueryKey(options?: Parameters<typeof client.geocode.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geocode', '/geocode', keyArgs] as const
}

export function getGeocodeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.geocode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geocode.get>>['error'], null>,
>(options?: Parameters<typeof client.geocode.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.geocode.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGeocodeQueryKey>
  >({
    queryKey: getGeocodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.geocode.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGeocode<
  TData = Extract<Awaited<ReturnType<typeof client.geocode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geocode.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.geocode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGeocodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.geocode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGeocodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGeocode<
  TData = Extract<Awaited<ReturnType<typeof client.geocode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geocode.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.geocode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGeocodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.geocode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGeocodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIsochroneQueryKey(options: Parameters<typeof client.isochrone.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['isochrone', '/isochrone', keyArgs] as const
}

export function getIsochroneQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.isochrone.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.isochrone.get>>['error'], null>,
>(options: Parameters<typeof client.isochrone.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.isochrone.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIsochroneQueryKey>
  >({
    queryKey: getIsochroneQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.isochrone.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIsochrone<
  TData = Extract<Awaited<ReturnType<typeof client.isochrone.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.isochrone.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.isochrone.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIsochroneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.isochrone.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getIsochroneQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIsochrone<
  TData = Extract<Awaited<ReturnType<typeof client.isochrone.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.isochrone.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.isochrone.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIsochroneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.isochrone.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getIsochroneQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMatchMutationKey() {
  return ['match', '/match', 'POST'] as const
}

export function getPostMatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.match.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.match.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.match.post>[0]
      options?: Parameters<typeof client.match.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.match.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMatch<
  TError = Exclude<Awaited<ReturnType<typeof client.match.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.match.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.match.post>[0]
          options?: Parameters<typeof client.match.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMatrixQueryKey(options?: Parameters<typeof client.matrix.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['matrix', '/matrix', keyArgs] as const
}

export function getMatrixQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.matrix.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matrix.get>>['error'], null>,
>(options?: Parameters<typeof client.matrix.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.matrix.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMatrixQueryKey>
  >({
    queryKey: getMatrixQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.matrix.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMatrix<
  TData = Extract<Awaited<ReturnType<typeof client.matrix.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matrix.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matrix.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatrixQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matrix.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMatrixQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMatrix<
  TData = Extract<Awaited<ReturnType<typeof client.matrix.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.matrix.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.matrix.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMatrixQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.matrix.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMatrixQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMatrixMutationKey() {
  return ['matrix', '/matrix', 'POST'] as const
}

export function getPostMatrixMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.matrix.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.matrix.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.matrix.post>[0]
      options?: Parameters<typeof client.matrix.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMatrixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.matrix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMatrix<
  TError = Exclude<Awaited<ReturnType<typeof client.matrix.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.matrix.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.matrix.post>[0]
          options?: Parameters<typeof client.matrix.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMatrixMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMatrixCalculateMutationKey() {
  return ['matrix', '/matrix/calculate', 'POST'] as const
}

export function getPostMatrixCalculateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.matrix.calculate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.matrix.calculate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.matrix.calculate.post>[0]
      options?: Parameters<typeof client.matrix.calculate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMatrixCalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.matrix.calculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMatrixCalculate<
  TError = Exclude<Awaited<ReturnType<typeof client.matrix.calculate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.matrix.calculate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.matrix.calculate.post>[0]
          options?: Parameters<typeof client.matrix.calculate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMatrixCalculateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMatrixSolutionJobIdQueryKey(
  params: Parameters<typeof client.matrix.solution>[0],
) {
  return ['matrix', '/matrix/solution/{jobId}', params] as const
}

export function getMatrixSolutionJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.matrix.solution>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.matrix.solution>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.matrix.solution>[0],
  options?: Parameters<ReturnType<typeof client.matrix.solution>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.matrix.solution>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMatrixSolutionJobIdQueryKey>
  >({
    queryKey: getMatrixSolutionJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.matrix
        .solution(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMatrixSolutionJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.matrix.solution>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.matrix.solution>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.matrix.solution>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.matrix.solution>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMatrixSolutionJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.matrix.solution>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMatrixSolutionJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMatrixSolutionJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.matrix.solution>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.matrix.solution>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.matrix.solution>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.matrix.solution>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMatrixSolutionJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.matrix.solution>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMatrixSolutionJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRouteQueryKey(options: Parameters<typeof client.route.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['route', '/route', keyArgs] as const
}

export function getRouteQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.get>>['error'], null>,
>(options: Parameters<typeof client.route.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRouteQueryKey>
  >({
    queryKey: getRouteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.route.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoute<
  TData = Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRouteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.route.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRouteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoute<
  TData = Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRouteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.route.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRouteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRouteMutationKey() {
  return ['route', '/route', 'POST'] as const
}

export function getPostRouteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.route.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.route.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.route.post>[0]
      options?: Parameters<typeof client.route.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRouteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.route.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoute<
  TError = Exclude<Awaited<ReturnType<typeof client.route.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.route.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.route.post>[0]
          options?: Parameters<typeof client.route.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRouteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRouteInfoQueryKey() {
  return ['route', '/route/info'] as const
}

export function getRouteInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.route.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.info.get>>['error'], null>,
>(options?: Parameters<typeof client.route.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.route.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRouteInfoQueryKey>
  >({
    queryKey: getRouteInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.route.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRouteInfo<
  TData = Extract<Awaited<ReturnType<typeof client.route.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.route.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRouteInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.route.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRouteInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRouteInfo<
  TData = Extract<Awaited<ReturnType<typeof client.route.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.route.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRouteInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.route.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRouteInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVrpMutationKey() {
  return ['vrp', '/vrp', 'POST'] as const
}

export function getPostVrpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vrp.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vrp.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vrp.post>[0]
      options?: Parameters<typeof client.vrp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVrpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vrp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVrp<
  TError = Exclude<Awaited<ReturnType<typeof client.vrp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.vrp.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.vrp.post>[0]
          options?: Parameters<typeof client.vrp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVrpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVrpOptimizeMutationKey() {
  return ['vrp', '/vrp/optimize', 'POST'] as const
}

export function getPostVrpOptimizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vrp.optimize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vrp.optimize.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vrp.optimize.post>[0]
      options?: Parameters<typeof client.vrp.optimize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVrpOptimizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vrp.optimize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVrpOptimize<
  TError = Exclude<Awaited<ReturnType<typeof client.vrp.optimize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.vrp.optimize.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.vrp.optimize.post>[0]
          options?: Parameters<typeof client.vrp.optimize.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVrpOptimizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVrpSolutionJobIdQueryKey(params: Parameters<typeof client.vrp.solution>[0]) {
  return ['vrp', '/vrp/solution/{jobId}', params] as const
}

export function getVrpSolutionJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vrp.solution>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vrp.solution>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vrp.solution>[0],
  options?: Parameters<ReturnType<typeof client.vrp.solution>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vrp.solution>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVrpSolutionJobIdQueryKey>
  >({
    queryKey: getVrpSolutionJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vrp
        .solution(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVrpSolutionJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vrp.solution>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vrp.solution>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vrp.solution>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vrp.solution>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVrpSolutionJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vrp.solution>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVrpSolutionJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVrpSolutionJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vrp.solution>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vrp.solution>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vrp.solution>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vrp.solution>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVrpSolutionJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vrp.solution>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVrpSolutionJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
