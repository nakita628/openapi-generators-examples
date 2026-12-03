import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiPatchV1AdvisoriesQueryKey(
  options?: Parameters<typeof client.api.patch.v1.advisories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/advisories', keyArgs] as const
}

export function getApiPatchV1AdvisoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>['error'], null>,
>(options?: Parameters<typeof client.api.patch.v1.advisories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1AdvisoriesQueryKey>
  >({
    queryKey: getApiPatchV1AdvisoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1.advisories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1Advisories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1AdvisoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patch.v1.advisories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatchV1AdvisoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPatchV1AdvisoriesAdvisoryIdQueryKey(
  params: Parameters<typeof client.api.patch.v1.advisories>[0],
) {
  return ['api', '/api/patch/v1/advisories/{advisory_id}', params] as const
}

export function getApiPatchV1AdvisoriesAdvisoryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.advisories>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1AdvisoriesAdvisoryIdQueryKey>
  >({
    queryKey: getApiPatchV1AdvisoriesAdvisoryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1
        .advisories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1AdvisoriesAdvisoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patch.v1.advisories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1AdvisoriesAdvisoryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatchV1AdvisoriesAdvisoryIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPatchV1AdvisoriesAdvisoryIdSystemsQueryKey(
  params: Parameters<typeof client.api.patch.v1.advisories>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/advisories/{advisory_id}/systems', params, keyArgs] as const
}

export function getApiPatchV1AdvisoriesAdvisoryIdSystemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.advisories>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1AdvisoriesAdvisoryIdSystemsQueryKey>
  >({
    queryKey: getApiPatchV1AdvisoriesAdvisoryIdSystemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1
        .advisories(params)
        .systems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1AdvisoriesAdvisoryIdSystems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patch.v1.advisories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1AdvisoriesAdvisoryIdSystemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatchV1AdvisoriesAdvisoryIdSystemsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiPatchV1ExportAdvisoriesQueryKey(
  options?: Parameters<typeof client.api.patch.v1.export.advisories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/advisories', keyArgs] as const
}

export function getApiPatchV1ExportAdvisoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.patch.v1.export.advisories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1ExportAdvisoriesQueryKey>
  >({
    queryKey: getApiPatchV1ExportAdvisoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1.export.advisories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1ExportAdvisories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1ExportAdvisoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patch.v1.export.advisories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatchV1ExportAdvisoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsQueryKey(
  params: Parameters<typeof client.api.patch.v1.export.advisories>[0],
  options?: Parameters<
    ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/advisories/{advisory_id}/systems', params, keyArgs] as const
}

export function getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.export.advisories>[0],
  options?: Parameters<
    ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsQueryKey>
  >({
    queryKey: getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1.export
        .advisories(params)
        .systems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1ExportAdvisoriesAdvisoryIdSystems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patch.v1.export.advisories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiPatchV1ExportPackagesQueryKey(
  options?: Parameters<typeof client.api.patch.v1.export.packages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/packages', keyArgs] as const
}

export function getApiPatchV1ExportPackagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.patch.v1.export.packages.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1ExportPackagesQueryKey>
  >({
    queryKey: getApiPatchV1ExportPackagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1.export.packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1ExportPackages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1ExportPackagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patch.v1.export.packages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatchV1ExportPackagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPatchV1ExportPackagesPackageNameSystemsQueryKey(
  params: Parameters<typeof client.api.patch.v1.export.packages>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/packages/{package_name}/systems', params, keyArgs] as const
}

export function getApiPatchV1ExportPackagesPackageNameSystemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.export.packages>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1ExportPackagesPackageNameSystemsQueryKey>
  >({
    queryKey: getApiPatchV1ExportPackagesPackageNameSystemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1.export
        .packages(params)
        .systems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1ExportPackagesPackageNameSystems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patch.v1.export.packages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1ExportPackagesPackageNameSystemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatchV1ExportPackagesPackageNameSystemsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiPatchV1ExportSystemsQueryKey(
  options?: Parameters<typeof client.api.patch.v1.export.systems.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/systems', keyArgs] as const
}

export function getApiPatchV1ExportSystemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.patch.v1.export.systems.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1ExportSystemsQueryKey>
  >({
    queryKey: getApiPatchV1ExportSystemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1.export.systems.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1ExportSystems<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1ExportSystemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patch.v1.export.systems.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatchV1ExportSystemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPatchV1ExportSystemsInventoryIdAdvisoriesQueryKey(
  params: Parameters<typeof client.api.patch.v1.export.systems>[0],
  options?: Parameters<
    ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/systems/{inventory_id}/advisories', params, keyArgs] as const
}

export function getApiPatchV1ExportSystemsInventoryIdAdvisoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.export.systems>[0],
  options?: Parameters<
    ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1ExportSystemsInventoryIdAdvisoriesQueryKey>
  >({
    queryKey: getApiPatchV1ExportSystemsInventoryIdAdvisoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1.export
        .systems(params)
        .advisories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1ExportSystemsInventoryIdAdvisories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patch.v1.export.systems>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1ExportSystemsInventoryIdAdvisoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatchV1ExportSystemsInventoryIdAdvisoriesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiPatchV1ExportSystemsInventoryIdPackagesQueryKey(
  params: Parameters<typeof client.api.patch.v1.export.systems>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/systems/{inventory_id}/packages', params, keyArgs] as const
}

export function getApiPatchV1ExportSystemsInventoryIdPackagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.export.systems>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1ExportSystemsInventoryIdPackagesQueryKey>
  >({
    queryKey: getApiPatchV1ExportSystemsInventoryIdPackagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1.export
        .systems(params)
        .packages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1ExportSystemsInventoryIdPackages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patch.v1.export.systems>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1ExportSystemsInventoryIdPackagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatchV1ExportSystemsInventoryIdPackagesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiPatchV1PackagesIndexQueryKey(
  options?: Parameters<typeof client.api.patch.v1.packages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/packages/', keyArgs] as const
}

export function getApiPatchV1PackagesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.patch.v1.packages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1PackagesIndexQueryKey>
  >({
    queryKey: getApiPatchV1PackagesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1.packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1PackagesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1PackagesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patch.v1.packages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatchV1PackagesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPatchV1PackagesPackageNameQueryKey(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
) {
  return ['api', '/api/patch/v1/packages/{package_name}', params] as const
}

export function getApiPatchV1PackagesPackageNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1PackagesPackageNameQueryKey>
  >({
    queryKey: getApiPatchV1PackagesPackageNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1
        .packages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1PackagesPackageName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patch.v1.packages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1PackagesPackageNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatchV1PackagesPackageNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPatchV1PackagesPackageNameSystemsQueryKey(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/packages/{package_name}/systems', params, keyArgs] as const
}

export function getApiPatchV1PackagesPackageNameSystemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1PackagesPackageNameSystemsQueryKey>
  >({
    queryKey: getApiPatchV1PackagesPackageNameSystemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1
        .packages(params)
        .systems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1PackagesPackageNameSystems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patch.v1.packages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1PackagesPackageNameSystemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatchV1PackagesPackageNameSystemsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiPatchV1PackagesPackageNameVersionsQueryKey(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/packages/{package_name}/versions', params, keyArgs] as const
}

export function getApiPatchV1PackagesPackageNameVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.packages>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1PackagesPackageNameVersionsQueryKey>
  >({
    queryKey: getApiPatchV1PackagesPackageNameVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1
        .packages(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1PackagesPackageNameVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patch.v1.packages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1PackagesPackageNameVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatchV1PackagesPackageNameVersionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiPatchV1SystemsQueryKey(
  options?: Parameters<typeof client.api.patch.v1.systems.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/systems', keyArgs] as const
}

export function getApiPatchV1SystemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>['error'], null>,
>(options?: Parameters<typeof client.api.patch.v1.systems.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1SystemsQueryKey>
  >({
    queryKey: getApiPatchV1SystemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1.systems.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1Systems<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1SystemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patch.v1.systems.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatchV1SystemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPatchV1SystemsInventoryIdQueryKey(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
) {
  return ['api', '/api/patch/v1/systems/{inventory_id}', params] as const
}

export function getApiPatchV1SystemsInventoryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1SystemsInventoryIdQueryKey>
  >({
    queryKey: getApiPatchV1SystemsInventoryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1
        .systems(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1SystemsInventoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patch.v1.systems>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1SystemsInventoryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatchV1SystemsInventoryIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiPatchV1SystemsInventoryIdMutationKey() {
  return ['api', '/api/patch/v1/systems/{inventory_id}', 'DELETE'] as const
}

export function getDeleteApiPatchV1SystemsInventoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.patch.v1.systems>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPatchV1SystemsInventoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patch.v1.systems(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiPatchV1SystemsInventoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patch.v1.systems>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['delete']>[1]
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
    const mutationDefaults = getDeleteApiPatchV1SystemsInventoryIdMutationOptions<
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

export function getApiPatchV1SystemsInventoryIdAdvisoriesQueryKey(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/systems/{inventory_id}/advisories', params, keyArgs] as const
}

export function getApiPatchV1SystemsInventoryIdAdvisoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1SystemsInventoryIdAdvisoriesQueryKey>
  >({
    queryKey: getApiPatchV1SystemsInventoryIdAdvisoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1
        .systems(params)
        .advisories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1SystemsInventoryIdAdvisories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patch.v1.systems>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1SystemsInventoryIdAdvisoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatchV1SystemsInventoryIdAdvisoriesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiPatchV1SystemsInventoryIdPackagesQueryKey(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/systems/{inventory_id}/packages', params, keyArgs] as const
}

export function getApiPatchV1SystemsInventoryIdPackagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patch.v1.systems>[0],
  options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatchV1SystemsInventoryIdPackagesQueryKey>
  >({
    queryKey: getApiPatchV1SystemsInventoryIdPackagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patch.v1
        .systems(params)
        .packages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPatchV1SystemsInventoryIdPackages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patch.v1.systems>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPatchV1SystemsInventoryIdPackagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatchV1SystemsInventoryIdPackagesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiPatchV1ViewsAdvisoriesSystemsMutationKey() {
  return ['api', '/api/patch/v1/views/advisories/systems', 'POST'] as const
}

export function getPostApiPatchV1ViewsAdvisoriesSystemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.views.advisories.systems.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.views.advisories.systems.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.patch.v1.views.advisories.systems.post>[0]
      options?: Parameters<typeof client.api.patch.v1.views.advisories.systems.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatchV1ViewsAdvisoriesSystemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patch.v1.views.advisories.systems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPatchV1ViewsAdvisoriesSystems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.views.advisories.systems.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.views.advisories.systems.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.patch.v1.views.advisories.systems.post>[0]
            options?: Parameters<typeof client.api.patch.v1.views.advisories.systems.post>[1]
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
    const mutationDefaults = getPostApiPatchV1ViewsAdvisoriesSystemsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiPatchV1ViewsSystemsAdvisoriesMutationKey() {
  return ['api', '/api/patch/v1/views/systems/advisories', 'POST'] as const
}

export function getPostApiPatchV1ViewsSystemsAdvisoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.views.systems.advisories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patch.v1.views.systems.advisories.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.patch.v1.views.systems.advisories.post>[0]
      options?: Parameters<typeof client.api.patch.v1.views.systems.advisories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatchV1ViewsSystemsAdvisoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patch.v1.views.systems.advisories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPatchV1ViewsSystemsAdvisories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.views.systems.advisories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.views.systems.advisories.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.patch.v1.views.systems.advisories.post>[0]
            options?: Parameters<typeof client.api.patch.v1.views.systems.advisories.post>[1]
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
    const mutationDefaults = getPostApiPatchV1ViewsSystemsAdvisoriesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
