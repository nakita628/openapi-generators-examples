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

export function getArchiveKey() {
  return ['archive'] as const
}

export function getAreaKey() {
  return ['area'] as const
}

export function getClutterKey() {
  return ['clutter'] as const
}

export function getInterferenceKey() {
  return ['interference'] as const
}

export function getMeshKey() {
  return ['mesh'] as const
}

export function getNetworkKey() {
  return ['network'] as const
}

export function getPathKey() {
  return ['path'] as const
}

export function getPointsKey() {
  return ['points'] as const
}

export function getArchiveDeleteQueryKey(options: Parameters<typeof client.archive.delete.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archive', '/archive/delete', keyArgs] as const
}

export function getArchiveDeleteQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.archive.delete.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.delete.get>>['error'], null>,
>(options: Parameters<typeof client.archive.delete.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.archive.delete.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArchiveDeleteQueryKey>
  >({
    queryKey: getArchiveDeleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.archive.delete.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useArchiveDelete<
  TData = Extract<Awaited<ReturnType<typeof client.archive.delete.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.delete.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archive.delete.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchiveDeleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archive.delete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getArchiveDeleteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArchiveDelete<
  TData = Extract<Awaited<ReturnType<typeof client.archive.delete.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.delete.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archive.delete.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchiveDeleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archive.delete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getArchiveDeleteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getArchiveDeleteNetworkQueryKey(
  options: Parameters<typeof client.archive.delete.network.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archive', '/archive/delete/network', keyArgs] as const
}

export function getArchiveDeleteNetworkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.archive.delete.network.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.delete.network.get>>['error'], null>,
>(options: Parameters<typeof client.archive.delete.network.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.archive.delete.network.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArchiveDeleteNetworkQueryKey>
  >({
    queryKey: getArchiveDeleteNetworkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.archive.delete.network.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useArchiveDeleteNetwork<
  TData = Extract<
    Awaited<ReturnType<typeof client.archive.delete.network.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.delete.network.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.archive.delete.network.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArchiveDeleteNetworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archive.delete.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getArchiveDeleteNetworkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArchiveDeleteNetwork<
  TData = Extract<
    Awaited<ReturnType<typeof client.archive.delete.network.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.delete.network.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.archive.delete.network.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArchiveDeleteNetworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archive.delete.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getArchiveDeleteNetworkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getArchiveExportQueryKey(options: Parameters<typeof client.archive.export.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archive', '/archive/export', keyArgs] as const
}

export function getArchiveExportQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.archive.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.export.get>>['error'], null>,
>(options: Parameters<typeof client.archive.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.archive.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArchiveExportQueryKey>
  >({
    queryKey: getArchiveExportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.archive.export.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useArchiveExport<
  TData = Extract<Awaited<ReturnType<typeof client.archive.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.export.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archive.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchiveExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archive.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getArchiveExportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArchiveExport<
  TData = Extract<Awaited<ReturnType<typeof client.archive.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.export.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archive.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchiveExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archive.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getArchiveExportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getArchiveListQueryKey(options?: Parameters<typeof client.archive.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archive', '/archive/list', keyArgs] as const
}

export function getArchiveListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.archive.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.list.get>>['error'], null>,
>(options?: Parameters<typeof client.archive.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.archive.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArchiveListQueryKey>
  >({
    queryKey: getArchiveListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.archive.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useArchiveList<
  TData = Extract<Awaited<ReturnType<typeof client.archive.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archive.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchiveListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archive.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getArchiveListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArchiveList<
  TData = Extract<Awaited<ReturnType<typeof client.archive.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archive.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchiveListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archive.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getArchiveListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAreaMutationKey() {
  return ['area', '/area', 'POST'] as const
}

export function getPostAreaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.area.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.area.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.area.post>[0]
      options?: Parameters<typeof client.area.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAreaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.area.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostArea<
  TError = Exclude<Awaited<ReturnType<typeof client.area.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.area.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.area.post>[0]
          options?: Parameters<typeof client.area.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAreaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostClutterAddMutationKey() {
  return ['clutter', '/clutter/add', 'POST'] as const
}

export function getPostClutterAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.clutter.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.clutter.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.clutter.add.post>[0]
      options?: Parameters<typeof client.clutter.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClutterAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clutter.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClutterAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.clutter.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.clutter.add.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.clutter.add.post>[0]
          options?: Parameters<typeof client.clutter.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClutterAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInterferenceQueryKey(options: Parameters<typeof client.interference.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['interference', '/interference', keyArgs] as const
}

export function getInterferenceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.interference.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.interference.get>>['error'], null>,
>(options: Parameters<typeof client.interference.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.interference.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInterferenceQueryKey>
  >({
    queryKey: getInterferenceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.interference.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInterference<
  TData = Extract<Awaited<ReturnType<typeof client.interference.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.interference.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.interference.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInterferenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.interference.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getInterferenceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInterference<
  TData = Extract<Awaited<ReturnType<typeof client.interference.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.interference.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.interference.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInterferenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.interference.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getInterferenceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeshQueryKey(options: Parameters<typeof client.mesh.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mesh', '/mesh', keyArgs] as const
}

export function getMeshQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mesh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mesh.get>>['error'], null>,
>(options: Parameters<typeof client.mesh.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mesh.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeshQueryKey>
  >({
    queryKey: getMeshQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mesh.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMesh<
  TData = Extract<Awaited<ReturnType<typeof client.mesh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mesh.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mesh.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeshQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mesh.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMeshQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMesh<
  TData = Extract<Awaited<ReturnType<typeof client.mesh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mesh.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mesh.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeshQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mesh.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMeshQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworkQueryKey(options: Parameters<typeof client.network.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['network', '/network', keyArgs] as const
}

export function getNetworkQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(options: Parameters<typeof client.network.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkQueryKey>
  >({
    queryKey: getNetworkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.network.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetwork<
  TData = Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNetworkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetwork<
  TData = Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNetworkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPathMutationKey() {
  return ['path', '/path', 'POST'] as const
}

export function getPostPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.path.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.path.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.path.post>[0]
      options?: Parameters<typeof client.path.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.path.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPath<
  TError = Exclude<Awaited<ReturnType<typeof client.path.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.path.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.path.post>[0]
          options?: Parameters<typeof client.path.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPathMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPointsMutationKey() {
  return ['points', '/points', 'POST'] as const
}

export function getPostPointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.points.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.points.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.points.post>[0]
      options?: Parameters<typeof client.points.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.points.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPoints<
  TError = Exclude<Awaited<ReturnType<typeof client.points.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.points.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.points.post>[0]
          options?: Parameters<typeof client.points.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
