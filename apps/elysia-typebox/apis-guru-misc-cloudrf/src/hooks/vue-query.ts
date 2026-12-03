import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function getArchiveDeleteQueryOptions(
  options: Parameters<typeof client.archive.delete.get>[0],
) {
  return {
    queryKey: getArchiveDeleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.archive.delete.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArchiveDelete<
  TData = Extract<Awaited<ReturnType<typeof client.archive.delete.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.delete.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.archive.delete.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.archive.delete.get>>, { error: null }>['data'],
          ReturnType<typeof getArchiveDeleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archive.delete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArchiveDeleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.archive.delete.get({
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

export function getArchiveDeleteNetworkQueryKey(
  options: Parameters<typeof client.archive.delete.network.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archive', '/archive/delete/network', keyArgs] as const
}

export function getArchiveDeleteNetworkQueryOptions(
  options: Parameters<typeof client.archive.delete.network.get>[0],
) {
  return {
    queryKey: getArchiveDeleteNetworkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.archive.delete.network.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.archive.delete.network.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.archive.delete.network.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArchiveDeleteNetworkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archive.delete.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArchiveDeleteNetworkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.archive.delete.network.get({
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

export function getArchiveExportQueryKey(options: Parameters<typeof client.archive.export.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archive', '/archive/export', keyArgs] as const
}

export function getArchiveExportQueryOptions(
  options: Parameters<typeof client.archive.export.get>[0],
) {
  return {
    queryKey: getArchiveExportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.archive.export.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArchiveExport<
  TData = Extract<Awaited<ReturnType<typeof client.archive.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.export.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.archive.export.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.archive.export.get>>, { error: null }>['data'],
          ReturnType<typeof getArchiveExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archive.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArchiveExportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.archive.export.get({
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

export function getArchiveListQueryKey(options?: Parameters<typeof client.archive.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archive', '/archive/list', keyArgs] as const
}

export function getArchiveListQueryOptions(
  options?: Parameters<typeof client.archive.list.get>[0],
) {
  return {
    queryKey: getArchiveListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.archive.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArchiveList<
  TData = Extract<Awaited<ReturnType<typeof client.archive.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.archive.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.archive.list.get>>, { error: null }>['data'],
          ReturnType<typeof getArchiveListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archive.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArchiveListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.archive.list.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.area.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.area.post>[0]
            options?: Parameters<typeof client.area.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.clutter.add.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.clutter.add.post>[0]
            options?: Parameters<typeof client.clutter.add.post>[1]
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

export function getInterferenceQueryOptions(
  options: Parameters<typeof client.interference.get>[0],
) {
  return {
    queryKey: getInterferenceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.interference.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInterference<
  TData = Extract<Awaited<ReturnType<typeof client.interference.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.interference.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.interference.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.interference.get>>, { error: null }>['data'],
          ReturnType<typeof getInterferenceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.interference.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInterferenceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.interference.get({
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

export function getMeshQueryKey(options: Parameters<typeof client.mesh.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mesh', '/mesh', keyArgs] as const
}

export function getMeshQueryOptions(options: Parameters<typeof client.mesh.get>[0]) {
  return {
    queryKey: getMeshQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mesh.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMesh<
  TData = Extract<Awaited<ReturnType<typeof client.mesh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mesh.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mesh.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mesh.get>>, { error: null }>['data'],
          ReturnType<typeof getMeshQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mesh.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeshQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mesh.get({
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

export function getNetworkQueryKey(options: Parameters<typeof client.network.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['network', '/network', keyArgs] as const
}

export function getNetworkQueryOptions(options: Parameters<typeof client.network.get>[0]) {
  return {
    queryKey: getNetworkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.network.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNetwork<
  TData = Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
          ReturnType<typeof getNetworkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNetworkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.network.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.path.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.path.post>[0]
            options?: Parameters<typeof client.path.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.points.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.points.post>[0]
            options?: Parameters<typeof client.points.post>[1]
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
