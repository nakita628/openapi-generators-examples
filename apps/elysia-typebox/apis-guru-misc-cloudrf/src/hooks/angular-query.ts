import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectArchiveDelete<
  TData = Extract<Awaited<ReturnType<typeof client.archive.delete.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.delete.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archive.delete.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchiveDeleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archive.delete.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getArchiveDeleteQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectArchiveDeleteNetwork<
  TData = Extract<
    Awaited<ReturnType<typeof client.archive.delete.network.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.delete.network.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getArchiveDeleteNetworkQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectArchiveExport<
  TData = Extract<Awaited<ReturnType<typeof client.archive.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.export.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archive.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchiveExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.archive.export.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getArchiveExportQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectArchiveList<
  TData = Extract<Awaited<ReturnType<typeof client.archive.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archive.list.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archive.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchiveListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archive.list.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArchiveListQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostArea<
  TError = Exclude<Awaited<ReturnType<typeof client.area.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAreaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostClutterAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.clutter.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClutterAddMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectInterference<
  TData = Extract<Awaited<ReturnType<typeof client.interference.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.interference.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.interference.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInterferenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.interference.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getInterferenceQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectMesh<
  TData = Extract<Awaited<ReturnType<typeof client.mesh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mesh.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mesh.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeshQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mesh.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMeshQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectNetwork<
  TData = Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.network.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNetworkQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostPath<
  TError = Exclude<Awaited<ReturnType<typeof client.path.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPathMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostPoints<
  TError = Exclude<Awaited<ReturnType<typeof client.points.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPointsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
