import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getApiPatchV1AdvisoriesQueryOptions(
  options?: Parameters<typeof client.api.patch.v1.advisories.get>[0],
) {
  return {
    queryKey: getApiPatchV1AdvisoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1.advisories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1Advisories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.advisories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1AdvisoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patch.v1.advisories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatchV1AdvisoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1.advisories.get({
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

export function getApiPatchV1AdvisoriesAdvisoryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.advisories>[0]>,
) {
  return ['api', '/api/patch/v1/advisories/{advisory_id}', toValue(params)] as const
}

export function getApiPatchV1AdvisoriesAdvisoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.advisories>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatchV1AdvisoriesAdvisoryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1
        .advisories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1AdvisoriesAdvisoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.advisories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1AdvisoriesAdvisoryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatchV1AdvisoriesAdvisoryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1
          .advisories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatchV1AdvisoriesAdvisoryIdSystemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.advisories>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/patch/v1/advisories/{advisory_id}/systems',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiPatchV1AdvisoriesAdvisoryIdSystemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.advisories>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatchV1AdvisoriesAdvisoryIdSystemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1
        .advisories(toValue(params))
        .systems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1AdvisoriesAdvisoryIdSystems<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.advisories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1AdvisoriesAdvisoryIdSystemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.advisories>['systems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPatchV1AdvisoriesAdvisoryIdSystemsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1
          .advisories(toValue(params))
          .systems.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatchV1ExportAdvisoriesQueryKey(
  options?: Parameters<typeof client.api.patch.v1.export.advisories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/advisories', keyArgs] as const
}

export function getApiPatchV1ExportAdvisoriesQueryOptions(
  options?: Parameters<typeof client.api.patch.v1.export.advisories.get>[0],
) {
  return {
    queryKey: getApiPatchV1ExportAdvisoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1.export.advisories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1ExportAdvisories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.export.advisories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1ExportAdvisoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patch.v1.export.advisories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatchV1ExportAdvisoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1.export.advisories.get({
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

export function getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.export.advisories>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/patch/v1/export/advisories/{advisory_id}/systems',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.export.advisories>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1.export
        .advisories(toValue(params))
        .systems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1ExportAdvisoriesAdvisoryIdSystems<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.export.advisories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.advisories>['systems']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1.export
          .advisories(toValue(params))
          .systems.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatchV1ExportPackagesQueryKey(
  options?: Parameters<typeof client.api.patch.v1.export.packages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/packages', keyArgs] as const
}

export function getApiPatchV1ExportPackagesQueryOptions(
  options?: Parameters<typeof client.api.patch.v1.export.packages.get>[0],
) {
  return {
    queryKey: getApiPatchV1ExportPackagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1.export.packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1ExportPackages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.export.packages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1ExportPackagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patch.v1.export.packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatchV1ExportPackagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1.export.packages.get({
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

export function getApiPatchV1ExportPackagesPackageNameSystemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.export.packages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/patch/v1/export/packages/{package_name}/systems',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiPatchV1ExportPackagesPackageNameSystemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.export.packages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiPatchV1ExportPackagesPackageNameSystemsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1.export
        .packages(toValue(params))
        .systems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1ExportPackagesPackageNameSystems<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.export.packages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1ExportPackagesPackageNameSystemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.packages>['systems']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPatchV1ExportPackagesPackageNameSystemsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1.export
          .packages(toValue(params))
          .systems.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatchV1ExportSystemsQueryKey(
  options?: Parameters<typeof client.api.patch.v1.export.systems.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/export/systems', keyArgs] as const
}

export function getApiPatchV1ExportSystemsQueryOptions(
  options?: Parameters<typeof client.api.patch.v1.export.systems.get>[0],
) {
  return {
    queryKey: getApiPatchV1ExportSystemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1.export.systems.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1ExportSystems<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.export.systems.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1ExportSystemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patch.v1.export.systems.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatchV1ExportSystemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1.export.systems.get({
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

export function getApiPatchV1ExportSystemsInventoryIdAdvisoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.export.systems>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/patch/v1/export/systems/{inventory_id}/advisories',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiPatchV1ExportSystemsInventoryIdAdvisoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.export.systems>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiPatchV1ExportSystemsInventoryIdAdvisoriesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1.export
        .systems(toValue(params))
        .advisories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1ExportSystemsInventoryIdAdvisories<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.export.systems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1ExportSystemsInventoryIdAdvisoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.systems>['advisories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPatchV1ExportSystemsInventoryIdAdvisoriesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1.export
          .systems(toValue(params))
          .advisories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatchV1ExportSystemsInventoryIdPackagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.export.systems>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/patch/v1/export/systems/{inventory_id}/packages',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiPatchV1ExportSystemsInventoryIdPackagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.export.systems>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiPatchV1ExportSystemsInventoryIdPackagesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1.export
        .systems(toValue(params))
        .packages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1ExportSystemsInventoryIdPackages<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.export.systems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1ExportSystemsInventoryIdPackagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.patch.v1.export.systems>['packages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPatchV1ExportSystemsInventoryIdPackagesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1.export
          .systems(toValue(params))
          .packages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatchV1PackagesIndexQueryKey(
  options?: Parameters<typeof client.api.patch.v1.packages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/packages/', keyArgs] as const
}

export function getApiPatchV1PackagesIndexQueryOptions(
  options?: Parameters<typeof client.api.patch.v1.packages.get>[0],
) {
  return {
    queryKey: getApiPatchV1PackagesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1.packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1PackagesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.packages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1PackagesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patch.v1.packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatchV1PackagesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1.packages.get({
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

export function getApiPatchV1PackagesPackageNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.packages>[0]>,
) {
  return ['api', '/api/patch/v1/packages/{package_name}', toValue(params)] as const
}

export function getApiPatchV1PackagesPackageNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.packages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatchV1PackagesPackageNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1
        .packages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1PackagesPackageName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.packages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1PackagesPackageNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatchV1PackagesPackageNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1
          .packages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatchV1PackagesPackageNameSystemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.packages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/packages/{package_name}/systems', toValue(params), keyArgs] as const
}

export function getApiPatchV1PackagesPackageNameSystemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.packages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatchV1PackagesPackageNameSystemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1
        .packages(toValue(params))
        .systems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1PackagesPackageNameSystems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.packages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1PackagesPackageNameSystemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['systems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPatchV1PackagesPackageNameSystemsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1
          .packages(toValue(params))
          .systems.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatchV1PackagesPackageNameVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.packages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/patch/v1/packages/{package_name}/versions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiPatchV1PackagesPackageNameVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.packages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatchV1PackagesPackageNameVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1
        .packages(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1PackagesPackageNameVersions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.packages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1PackagesPackageNameVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.packages>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPatchV1PackagesPackageNameVersionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1
          .packages(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatchV1SystemsQueryKey(
  options?: Parameters<typeof client.api.patch.v1.systems.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/systems', keyArgs] as const
}

export function getApiPatchV1SystemsQueryOptions(
  options?: Parameters<typeof client.api.patch.v1.systems.get>[0],
) {
  return {
    queryKey: getApiPatchV1SystemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1.systems.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1Systems<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patch.v1.systems.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1SystemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patch.v1.systems.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatchV1SystemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1.systems.get({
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

export function getApiPatchV1SystemsInventoryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.systems>[0]>,
) {
  return ['api', '/api/patch/v1/systems/{inventory_id}', toValue(params)] as const
}

export function getApiPatchV1SystemsInventoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.systems>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatchV1SystemsInventoryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1
        .systems(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1SystemsInventoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.systems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1SystemsInventoryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatchV1SystemsInventoryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1
          .systems(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.systems>[0]>) {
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
      const { data, error } = await client.api.patch.v1
        .systems(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPatchV1SystemsInventoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.systems>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiPatchV1SystemsInventoryIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatchV1SystemsInventoryIdAdvisoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.systems>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/patch/v1/systems/{inventory_id}/advisories',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiPatchV1SystemsInventoryIdAdvisoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.systems>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatchV1SystemsInventoryIdAdvisoriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1
        .systems(toValue(params))
        .advisories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1SystemsInventoryIdAdvisories<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.systems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1SystemsInventoryIdAdvisoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['advisories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPatchV1SystemsInventoryIdAdvisoriesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1
          .systems(toValue(params))
          .advisories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatchV1SystemsInventoryIdPackagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.systems>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patch/v1/systems/{inventory_id}/packages', toValue(params), keyArgs] as const
}

export function getApiPatchV1SystemsInventoryIdPackagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.systems>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatchV1SystemsInventoryIdPackagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patch.v1
        .systems(toValue(params))
        .packages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatchV1SystemsInventoryIdPackages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patch.v1.systems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatchV1SystemsInventoryIdPackagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patch.v1.systems>['packages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPatchV1SystemsInventoryIdPackagesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patch.v1
          .systems(toValue(params))
          .packages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiPatchV1ViewsAdvisoriesSystems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.views.advisories.systems.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPatchV1ViewsAdvisoriesSystemsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiPatchV1ViewsSystemsAdvisories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patch.v1.views.systems.advisories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPatchV1ViewsSystemsAdvisoriesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
