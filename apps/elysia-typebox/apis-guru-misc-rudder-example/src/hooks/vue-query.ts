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

export function getArchivesKey() {
  return ['archives'] as const
}

export function getBrandingKey() {
  return ['branding'] as const
}

export function getChangeRequestsKey() {
  return ['changeRequests'] as const
}

export function getComplianceKey() {
  return ['compliance'] as const
}

export function getCveKey() {
  return ['cve'] as const
}

export function getDatasourcesKey() {
  return ['datasources'] as const
}

export function getDirectivesKey() {
  return ['directives'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getInfoKey() {
  return ['info'] as const
}

export function getInventoriesKey() {
  return ['inventories'] as const
}

export function getMethodsKey() {
  return ['methods'] as const
}

export function getNodesKey() {
  return ['nodes'] as const
}

export function getParametersKey() {
  return ['parameters'] as const
}

export function getRulesKey() {
  return ['rules'] as const
}

export function getScaleoutrelayKey() {
  return ['scaleoutrelay'] as const
}

export function getSecretKey() {
  return ['secret'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getSystemKey() {
  return ['system'] as const
}

export function getTechniquesKey() {
  return ['techniques'] as const
}

export function getUsermanagementKey() {
  return ['usermanagement'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getValidatedUsersKey() {
  return ['validatedUsers'] as const
}

export function getApiChangeRequestsQueryKey() {
  return ['api', '/api/changeRequests'] as const
}

export function getApiChangeRequestsQueryOptions(
  options?: Parameters<typeof client.api.changeRequests.get>[0],
) {
  return {
    queryKey: getApiChangeRequestsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.changeRequests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiChangeRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.changeRequests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.changeRequests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.changeRequests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.changeRequests.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiChangeRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.changeRequests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiChangeRequestsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.changeRequests.get({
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

export function getArchivesExportQueryKey(
  options?: Parameters<typeof client.archives.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archives', '/archives/export', keyArgs] as const
}

export function getArchivesExportQueryOptions(
  options?: Parameters<typeof client.archives.export.get>[0],
) {
  return {
    queryKey: getArchivesExportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.archives.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArchivesExport<
  TData = Extract<Awaited<ReturnType<typeof client.archives.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.archives.export.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.archives.export.get>>, { error: null }>['data'],
          ReturnType<typeof getArchivesExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archives.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArchivesExportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.archives.export.get({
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

export function getPostArchivesImportMutationKey() {
  return ['archives', '/archives/import', 'POST'] as const
}

export function getPostArchivesImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.archives.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.archives.import.post>[0]
      options?: Parameters<typeof client.archives.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostArchivesImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.archives.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostArchivesImport<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.archives.import.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.archives.import.post>[0]
            options?: Parameters<typeof client.archives.import.post>[1]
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
  const mutationDefaults = getPostArchivesImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBrandingQueryKey() {
  return ['branding', '/branding'] as const
}

export function getBrandingQueryOptions(options?: Parameters<typeof client.branding.get>[0]) {
  return {
    queryKey: getBrandingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.branding.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBranding<
  TData = Extract<Awaited<ReturnType<typeof client.branding.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branding.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.branding.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.branding.get>>, { error: null }>['data'],
          ReturnType<typeof getBrandingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.branding.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBrandingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.branding.get({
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

export function getPostBrandingMutationKey() {
  return ['branding', '/branding', 'POST'] as const
}

export function getPostBrandingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.branding.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.branding.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.branding.post>[0]
      options?: Parameters<typeof client.branding.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBrandingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.branding.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBranding<
  TError = Exclude<Awaited<ReturnType<typeof client.branding.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.branding.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.branding.post>[0]
            options?: Parameters<typeof client.branding.post>[1]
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
  const mutationDefaults = getPostBrandingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBrandingReloadMutationKey() {
  return ['branding', '/branding/reload', 'POST'] as const
}

export function getPostBrandingReloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.branding.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.branding.reload.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.branding.reload.post>[0]
      options?: Parameters<typeof client.branding.reload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBrandingReloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.branding.reload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBrandingReload<
  TError = Exclude<Awaited<ReturnType<typeof client.branding.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.branding.reload.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.branding.reload.post>[0]
            options?: Parameters<typeof client.branding.reload.post>[1]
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
  const mutationDefaults = getPostBrandingReloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChangeRequestsChangeRequestIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.changeRequests>[0]>,
) {
  return ['changeRequests', '/changeRequests/{changeRequestId}', toValue(params)] as const
}

export function getChangeRequestsChangeRequestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.changeRequests>[0]>,
  options?: Parameters<ReturnType<typeof client.changeRequests>['get']>[0],
) {
  return {
    queryKey: computed(() => getChangeRequestsChangeRequestIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .changeRequests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChangeRequestsChangeRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.changeRequests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.changeRequests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.changeRequests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChangeRequestsChangeRequestIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.changeRequests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChangeRequestsChangeRequestIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .changeRequests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostChangeRequestsChangeRequestIdMutationKey() {
  return ['changeRequests', '/changeRequests/{changeRequestId}', 'POST'] as const
}

export function getPostChangeRequestsChangeRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.changeRequests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.changeRequests>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.changeRequests>['post']>[0]
      options?: Parameters<ReturnType<typeof client.changeRequests>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChangeRequestsChangeRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changeRequests(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChangeRequestsChangeRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.changeRequests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.changeRequests>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.changeRequests>['post']>[0]
            options?: Parameters<ReturnType<typeof client.changeRequests>['post']>[1]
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
  const mutationDefaults = getPostChangeRequestsChangeRequestIdMutationOptions<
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

export function getDeleteChangeRequestsChangeRequestIdMutationKey() {
  return ['changeRequests', '/changeRequests/{changeRequestId}', 'DELETE'] as const
}

export function getDeleteChangeRequestsChangeRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.changeRequests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.changeRequests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.changeRequests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.changeRequests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChangeRequestsChangeRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changeRequests(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChangeRequestsChangeRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.changeRequests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.changeRequests>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.changeRequests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.changeRequests>['delete']>[1]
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
  const mutationDefaults = getDeleteChangeRequestsChangeRequestIdMutationOptions<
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

export function getPostChangeRequestsChangeRequestIdAcceptMutationKey() {
  return ['changeRequests', '/changeRequests/{changeRequestId}/accept', 'POST'] as const
}

export function getPostChangeRequestsChangeRequestIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.changeRequests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.changeRequests>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.changeRequests>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.changeRequests>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChangeRequestsChangeRequestIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .changeRequests(toValue(params))
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChangeRequestsChangeRequestIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.changeRequests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.changeRequests>['accept']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.changeRequests>['accept']['post']>[0]
            options?: Parameters<ReturnType<typeof client.changeRequests>['accept']['post']>[1]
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
  const mutationDefaults = getPostChangeRequestsChangeRequestIdAcceptMutationOptions<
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

export function getComplianceQueryKey(options?: Parameters<typeof client.compliance.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['compliance', '/compliance', keyArgs] as const
}

export function getComplianceQueryOptions(options?: Parameters<typeof client.compliance.get>[0]) {
  return {
    queryKey: getComplianceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.compliance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompliance<
  TData = Extract<Awaited<ReturnType<typeof client.compliance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.compliance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.compliance.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.compliance.get>>, { error: null }>['data'],
          ReturnType<typeof getComplianceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.compliance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getComplianceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.compliance.get({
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

export function getComplianceNodesQueryKey(
  options?: Parameters<typeof client.compliance.nodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['compliance', '/compliance/nodes', keyArgs] as const
}

export function getComplianceNodesQueryOptions(
  options?: Parameters<typeof client.compliance.nodes.get>[0],
) {
  return {
    queryKey: getComplianceNodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.compliance.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useComplianceNodes<
  TData = Extract<Awaited<ReturnType<typeof client.compliance.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.compliance.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.compliance.nodes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.compliance.nodes.get>>, { error: null }>['data'],
          ReturnType<typeof getComplianceNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.compliance.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getComplianceNodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.compliance.nodes.get({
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

export function getComplianceNodesNodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.compliance.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.compliance.nodes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['compliance', '/compliance/nodes/{nodeId}', toValue(params), keyArgs] as const
}

export function getComplianceNodesNodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.compliance.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.compliance.nodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getComplianceNodesNodeIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.compliance
        .nodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useComplianceNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.compliance.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.compliance.nodes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.compliance.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.compliance.nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.compliance.nodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getComplianceNodesNodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.compliance.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getComplianceNodesNodeIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.compliance
          .nodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getComplianceRulesQueryKey(
  options?: Parameters<typeof client.compliance.rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['compliance', '/compliance/rules', keyArgs] as const
}

export function getComplianceRulesQueryOptions(
  options?: Parameters<typeof client.compliance.rules.get>[0],
) {
  return {
    queryKey: getComplianceRulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.compliance.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useComplianceRules<
  TData = Extract<Awaited<ReturnType<typeof client.compliance.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.compliance.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.compliance.rules.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.compliance.rules.get>>, { error: null }>['data'],
          ReturnType<typeof getComplianceRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.compliance.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getComplianceRulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.compliance.rules.get({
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

export function getComplianceRulesRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.compliance.rules>[0]>,
  options?: Parameters<ReturnType<typeof client.compliance.rules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['compliance', '/compliance/rules/{ruleId}', toValue(params), keyArgs] as const
}

export function getComplianceRulesRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.compliance.rules>[0]>,
  options?: Parameters<ReturnType<typeof client.compliance.rules>['get']>[0],
) {
  return {
    queryKey: computed(() => getComplianceRulesRuleIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.compliance
        .rules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useComplianceRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.compliance.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.compliance.rules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.compliance.rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.compliance.rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.compliance.rules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getComplianceRulesRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.compliance.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getComplianceRulesRuleIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.compliance
          .rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCveQueryKey() {
  return ['cve', '/cve'] as const
}

export function getCveQueryOptions(options?: Parameters<typeof client.cve.get>[0]) {
  return {
    queryKey: getCveQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cve.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCve<
  TData = Extract<Awaited<ReturnType<typeof client.cve.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cve.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cve.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cve.get>>, { error: null }>['data'],
          ReturnType<typeof getCveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cve.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCveQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cve.get({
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

export function getPostCveCheckMutationKey() {
  return ['cve', '/cve/check', 'POST'] as const
}

export function getPostCveCheckMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cve.check.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.cve.check.post>[0]
      options?: Parameters<typeof client.cve.check.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCveCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cve.check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCveCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cve.check.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.cve.check.post>[0]
            options?: Parameters<typeof client.cve.check.post>[1]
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
  const mutationDefaults = getPostCveCheckMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCveCheckConfigQueryKey() {
  return ['cve', '/cve/check/config'] as const
}

export function getCveCheckConfigQueryOptions(
  options?: Parameters<typeof client.cve.check.config.get>[0],
) {
  return {
    queryKey: getCveCheckConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cve.check.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCveCheckConfig<
  TData = Extract<Awaited<ReturnType<typeof client.cve.check.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cve.check.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cve.check.config.get>>, { error: null }>['data'],
          ReturnType<typeof getCveCheckConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cve.check.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCveCheckConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cve.check.config.get({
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

export function getPostCveCheckConfigMutationKey() {
  return ['cve', '/cve/check/config', 'POST'] as const
}

export function getPostCveCheckConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cve.check.config.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cve.check.config.post>[0]
      options?: Parameters<typeof client.cve.check.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCveCheckConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cve.check.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCveCheckConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cve.check.config.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cve.check.config.post>[0]
            options?: Parameters<typeof client.cve.check.config.post>[1]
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
  const mutationDefaults = getPostCveCheckConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCveCheckLastQueryKey() {
  return ['cve', '/cve/check/last'] as const
}

export function getCveCheckLastQueryOptions(
  options?: Parameters<typeof client.cve.check.last.get>[0],
) {
  return {
    queryKey: getCveCheckLastQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cve.check.last.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCveCheckLast<
  TData = Extract<Awaited<ReturnType<typeof client.cve.check.last.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.last.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cve.check.last.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cve.check.last.get>>, { error: null }>['data'],
          ReturnType<typeof getCveCheckLastQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cve.check.last.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCveCheckLastQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cve.check.last.get({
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

export function getPostCveListMutationKey() {
  return ['cve', '/cve/list', 'POST'] as const
}

export function getPostCveListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cve.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cve.list.post>[0]
      options?: Parameters<typeof client.cve.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCveListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cve.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCveList<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cve.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cve.list.post>[0]
            options?: Parameters<typeof client.cve.list.post>[1]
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
  const mutationDefaults = getPostCveListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCveUpdateIndexMutationKey() {
  return ['cve', '/cve/update/', 'POST'] as const
}

export function getPostCveUpdateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cve.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cve.update.post>[0]
      options?: Parameters<typeof client.cve.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCveUpdateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cve.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCveUpdateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cve.update.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cve.update.post>[0]
            options?: Parameters<typeof client.cve.update.post>[1]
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
  const mutationDefaults = getPostCveUpdateIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCveUpdateFsMutationKey() {
  return ['cve', '/cve/update/fs', 'POST'] as const
}

export function getPostCveUpdateFsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.update.fs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cve.update.fs.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.cve.update.fs.post>[0]
      options?: Parameters<typeof client.cve.update.fs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCveUpdateFsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cve.update.fs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCveUpdateFs<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.update.fs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cve.update.fs.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.cve.update.fs.post>[0]
            options?: Parameters<typeof client.cve.update.fs.post>[1]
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
  const mutationDefaults = getPostCveUpdateFsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasourcesQueryKey() {
  return ['datasources', '/datasources'] as const
}

export function getDatasourcesQueryOptions(options?: Parameters<typeof client.datasources.get>[0]) {
  return {
    queryKey: getDatasourcesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.datasources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatasources<
  TData = Extract<Awaited<ReturnType<typeof client.datasources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.datasources.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.datasources.get>>, { error: null }>['data'],
          ReturnType<typeof getDatasourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatasourcesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.datasources.get({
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

export function getPutDatasourcesMutationKey() {
  return ['datasources', '/datasources', 'PUT'] as const
}

export function getPutDatasourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datasources.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datasources.put>[0]
      options?: Parameters<typeof client.datasources.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatasourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasources.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatasources<
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.datasources.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.datasources.put>[0]
            options?: Parameters<typeof client.datasources.put>[1]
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
  const mutationDefaults = getPutDatasourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDatasourcesReloadMutationKey() {
  return ['datasources', '/datasources/reload', 'POST'] as const
}

export function getPostDatasourcesReloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datasources.reload.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.datasources.reload.post>[0]
      options?: Parameters<typeof client.datasources.reload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasourcesReloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasources.reload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasourcesReload<
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.datasources.reload.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.datasources.reload.post>[0]
            options?: Parameters<typeof client.datasources.reload.post>[1]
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
  const mutationDefaults = getPostDatasourcesReloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDatasourcesReloadDatasourceIdMutationKey() {
  return ['datasources', '/datasources/reload/{datasourceId}', 'POST'] as const
}

export function getPostDatasourcesReloadDatasourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources.reload>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.datasources.reload>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasources.reload>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.datasources.reload>['post']>[0]
      options?: Parameters<ReturnType<typeof client.datasources.reload>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasourcesReloadDatasourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasources.reload(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasourcesReloadDatasourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources.reload>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.datasources.reload>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasources.reload>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.datasources.reload>['post']>[0]
            options?: Parameters<ReturnType<typeof client.datasources.reload>['post']>[1]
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
  const mutationDefaults = getPostDatasourcesReloadDatasourceIdMutationOptions<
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

export function getDatasourcesDatasourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.datasources>[0]>,
) {
  return ['datasources', '/datasources/{datasourceId}', toValue(params)] as const
}

export function getDatasourcesDatasourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.datasources>[0]>,
  options?: Parameters<ReturnType<typeof client.datasources>['get']>[0],
) {
  return {
    queryKey: computed(() => getDatasourcesDatasourceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .datasources(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatasourcesDatasourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.datasources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasources>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatasourcesDatasourceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatasourcesDatasourceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .datasources(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDatasourcesDatasourceIdMutationKey() {
  return ['datasources', '/datasources/{datasourceId}', 'POST'] as const
}

export function getPostDatasourcesDatasourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.datasources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasources>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.datasources>['post']>[0]
      options?: Parameters<ReturnType<typeof client.datasources>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasourcesDatasourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasources(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasourcesDatasourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.datasources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasources>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.datasources>['post']>[0]
            options?: Parameters<ReturnType<typeof client.datasources>['post']>[1]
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
  const mutationDefaults = getPostDatasourcesDatasourceIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDatasourcesDatasourceIdMutationKey() {
  return ['datasources', '/datasources/{datasourceId}', 'DELETE'] as const
}

export function getDeleteDatasourcesDatasourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.datasources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasources>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.datasources>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.datasources>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasourcesDatasourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasources(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatasourcesDatasourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.datasources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datasources>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.datasources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.datasources>['delete']>[1]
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
  const mutationDefaults = getDeleteDatasourcesDatasourceIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDirectivesQueryKey() {
  return ['directives', '/directives'] as const
}

export function getDirectivesQueryOptions(options?: Parameters<typeof client.directives.get>[0]) {
  return {
    queryKey: getDirectivesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.directives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDirectives<
  TData = Extract<Awaited<ReturnType<typeof client.directives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.directives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.directives.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.directives.get>>, { error: null }>['data'],
          ReturnType<typeof getDirectivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.directives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDirectivesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.directives.get({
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

export function getPutDirectivesMutationKey() {
  return ['directives', '/directives', 'PUT'] as const
}

export function getPutDirectivesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.directives.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.directives.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.directives.put>[0]
      options?: Parameters<typeof client.directives.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDirectivesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.directives.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDirectives<
  TError = Exclude<Awaited<ReturnType<typeof client.directives.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.directives.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.directives.put>[0]
            options?: Parameters<typeof client.directives.put>[1]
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
  const mutationDefaults = getPutDirectivesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDirectivesDirectiveIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.directives>[0]>,
) {
  return ['directives', '/directives/{directiveId}', toValue(params)] as const
}

export function getDirectivesDirectiveIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.directives>[0]>,
  options?: Parameters<ReturnType<typeof client.directives>['get']>[0],
) {
  return {
    queryKey: computed(() => getDirectivesDirectiveIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .directives(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDirectivesDirectiveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.directives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.directives>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.directives>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.directives>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.directives>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDirectivesDirectiveIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.directives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDirectivesDirectiveIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .directives(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDirectivesDirectiveIdMutationKey() {
  return ['directives', '/directives/{directiveId}', 'POST'] as const
}

export function getPostDirectivesDirectiveIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.directives>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.directives>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.directives>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.directives>['post']>[0]
      options?: Parameters<ReturnType<typeof client.directives>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDirectivesDirectiveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.directives(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDirectivesDirectiveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.directives>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.directives>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.directives>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.directives>['post']>[0]
            options?: Parameters<ReturnType<typeof client.directives>['post']>[1]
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
  const mutationDefaults = getPostDirectivesDirectiveIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDirectivesDirectiveIdMutationKey() {
  return ['directives', '/directives/{directiveId}', 'DELETE'] as const
}

export function getDeleteDirectivesDirectiveIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.directives>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.directives>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.directives>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.directives>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.directives>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDirectivesDirectiveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.directives(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDirectivesDirectiveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.directives>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.directives>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.directives>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.directives>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.directives>['delete']>[1]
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
  const mutationDefaults = getDeleteDirectivesDirectiveIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDirectivesDirectiveIdCheckMutationKey() {
  return ['directives', '/directives/{directiveId}/check', 'POST'] as const
}

export function getPostDirectivesDirectiveIdCheckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.directives>['check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.directives>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.directives>['check']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.directives>['check']['post']>[0]
      options?: Parameters<ReturnType<typeof client.directives>['check']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDirectivesDirectiveIdCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.directives(toValue(params)).check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDirectivesDirectiveIdCheck<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.directives>['check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.directives>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.directives>['check']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.directives>['check']['post']>[0]
            options?: Parameters<ReturnType<typeof client.directives>['check']['post']>[1]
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
  const mutationDefaults = getPostDirectivesDirectiveIdCheckMutationOptions<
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

export function getGroupsQueryKey() {
  return ['groups', '/groups'] as const
}

export function getGroupsQueryOptions(options?: Parameters<typeof client.groups.get>[0]) {
  return {
    queryKey: getGroupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          ReturnType<typeof getGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGroupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups.get({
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

export function getPutGroupsMutationKey() {
  return ['groups', '/groups', 'PUT'] as const
}

export function getPutGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.put>[0]
      options?: Parameters<typeof client.groups.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.groups.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.groups.put>[0]
            options?: Parameters<typeof client.groups.put>[1]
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
  const mutationDefaults = getPutGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutGroupsCategoriesMutationKey() {
  return ['groups', '/groups/categories', 'PUT'] as const
}

export function getPutGroupsCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.categories.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.categories.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.categories.put>[0]
      options?: Parameters<typeof client.groups.categories.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.categories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.categories.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.groups.categories.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.groups.categories.put>[0]
            options?: Parameters<typeof client.groups.categories.put>[1]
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
  const mutationDefaults = getPutGroupsCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsCategoriesGroupCategoryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.categories>[0]>,
) {
  return ['groups', '/groups/categories/{groupCategoryId}', toValue(params)] as const
}

export function getGroupsCategoriesGroupCategoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.categories>[0]>,
  options?: Parameters<ReturnType<typeof client.groups.categories>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsCategoriesGroupCategoryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups
        .categories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsCategoriesGroupCategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.categories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.categories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsCategoriesGroupCategoryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsCategoriesGroupCategoryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups
          .categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGroupsCategoriesGroupCategoryIdMutationKey() {
  return ['groups', '/groups/categories/{groupCategoryId}', 'POST'] as const
}

export function getPostGroupsCategoriesGroupCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups.categories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.categories>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups.categories>['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups.categories>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsCategoriesGroupCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.categories(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsCategoriesGroupCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.categories>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups.categories>['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups.categories>['post']>[1]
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
  const mutationDefaults = getPostGroupsCategoriesGroupCategoryIdMutationOptions<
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

export function getDeleteGroupsCategoriesGroupCategoryIdMutationKey() {
  return ['groups', '/groups/categories/{groupCategoryId}', 'DELETE'] as const
}

export function getDeleteGroupsCategoriesGroupCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups.categories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups.categories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups.categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsCategoriesGroupCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.categories(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsCategoriesGroupCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups.categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups.categories>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.groups.categories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups.categories>['delete']>[1]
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
  const mutationDefaults = getDeleteGroupsCategoriesGroupCategoryIdMutationOptions<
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

export function getGroupsTreeQueryKey() {
  return ['groups', '/groups/tree'] as const
}

export function getGroupsTreeQueryOptions(options?: Parameters<typeof client.groups.tree.get>[0]) {
  return {
    queryKey: getGroupsTreeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups.tree.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsTree<
  TData = Extract<Awaited<ReturnType<typeof client.groups.tree.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.tree.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.groups.tree.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.groups.tree.get>>, { error: null }>['data'],
          ReturnType<typeof getGroupsTreeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.tree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGroupsTreeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups.tree.get({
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

export function getGroupsGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
) {
  return ['groups', '/groups/{groupId}', toValue(params)] as const
}

export function getGroupsGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGroupsGroupIdMutationKey() {
  return ['groups', '/groups/{groupId}', 'POST'] as const
}

export function getPostGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['post']>[1]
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
  const mutationDefaults = getPostGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGroupsGroupIdMutationKey() {
  return ['groups', '/groups/{groupId}', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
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
  const mutationDefaults = getDeleteGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGroupsGroupIdReloadMutationKey() {
  return ['groups', '/groups/{groupId}/reload', 'POST'] as const
}

export function getPostGroupsGroupIdReloadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['reload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['reload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['reload']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['reload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdReloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(toValue(params)).reload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdReload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['reload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['reload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.groups>['reload']['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['reload']['post']>[1]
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
  const mutationDefaults = getPostGroupsGroupIdReloadMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInfoQueryKey() {
  return ['info', '/info'] as const
}

export function getInfoQueryOptions(options?: Parameters<typeof client.info.get>[0]) {
  return {
    queryKey: getInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.get({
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

export function getInfoDetailsEndpointNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.info.details>[0]>,
) {
  return ['info', '/info/details/{endpointName}', toValue(params)] as const
}

export function getInfoDetailsEndpointNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.info.details>[0]>,
  options?: Parameters<ReturnType<typeof client.info.details>['get']>[0],
) {
  return {
    queryKey: computed(() => getInfoDetailsEndpointNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info
        .details(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInfoDetailsEndpointName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info.details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.info.details>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.info.details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.info.details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.info.details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInfoDetailsEndpointNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info.details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInfoDetailsEndpointNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info
          .details(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInfoSectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.info>[0]>,
) {
  return ['info', '/info/{sectionId}', toValue(params)] as const
}

export function getInfoSectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.info>[0]>,
  options?: Parameters<ReturnType<typeof client.info>['get']>[0],
) {
  return {
    queryKey: computed(() => getInfoSectionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .info(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInfoSectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.info>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInfoSectionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInfoSectionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .info(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInventoriesInfoQueryKey() {
  return ['inventories', '/inventories/info'] as const
}

export function getInventoriesInfoQueryOptions(
  options?: Parameters<typeof client.inventories.info.get>[0],
) {
  return {
    queryKey: getInventoriesInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.inventories.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInventoriesInfo<
  TData = Extract<Awaited<ReturnType<typeof client.inventories.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inventories.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.inventories.info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.inventories.info.get>>, { error: null }>['data'],
          ReturnType<typeof getInventoriesInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inventories.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInventoriesInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.inventories.info.get({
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

export function getPostInventoriesUploadMutationKey() {
  return ['inventories', '/inventories/upload', 'POST'] as const
}

export function getPostInventoriesUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inventories.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inventories.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.inventories.upload.post>[0]
      options?: Parameters<typeof client.inventories.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoriesUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventories.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoriesUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.inventories.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.inventories.upload.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.inventories.upload.post>[0]
            options?: Parameters<typeof client.inventories.upload.post>[1]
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
  const mutationDefaults = getPostInventoriesUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoriesWatcherRestartMutationKey() {
  return ['inventories', '/inventories/watcher/restart', 'POST'] as const
}

export function getPostInventoriesWatcherRestartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inventories.watcher.restart.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.inventories.watcher.restart.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.inventories.watcher.restart.post>[0]
      options?: Parameters<typeof client.inventories.watcher.restart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoriesWatcherRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventories.watcher.restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoriesWatcherRestart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inventories.watcher.restart.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.inventories.watcher.restart.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.inventories.watcher.restart.post>[0]
            options?: Parameters<typeof client.inventories.watcher.restart.post>[1]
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
  const mutationDefaults = getPostInventoriesWatcherRestartMutationOptions<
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

export function getPostInventoriesWatcherStartMutationKey() {
  return ['inventories', '/inventories/watcher/start', 'POST'] as const
}

export function getPostInventoriesWatcherStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inventories.watcher.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.inventories.watcher.start.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.inventories.watcher.start.post>[0]
      options?: Parameters<typeof client.inventories.watcher.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoriesWatcherStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventories.watcher.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoriesWatcherStart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inventories.watcher.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.inventories.watcher.start.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.inventories.watcher.start.post>[0]
            options?: Parameters<typeof client.inventories.watcher.start.post>[1]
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
  const mutationDefaults = getPostInventoriesWatcherStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoriesWatcherStopMutationKey() {
  return ['inventories', '/inventories/watcher/stop', 'POST'] as const
}

export function getPostInventoriesWatcherStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inventories.watcher.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.inventories.watcher.stop.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.inventories.watcher.stop.post>[0]
      options?: Parameters<typeof client.inventories.watcher.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoriesWatcherStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventories.watcher.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoriesWatcherStop<
  TError = Exclude<Awaited<ReturnType<typeof client.inventories.watcher.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.inventories.watcher.stop.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.inventories.watcher.stop.post>[0]
            options?: Parameters<typeof client.inventories.watcher.stop.post>[1]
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
  const mutationDefaults = getPostInventoriesWatcherStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMethodsQueryKey() {
  return ['methods', '/methods'] as const
}

export function getMethodsQueryOptions(options?: Parameters<typeof client.methods.get>[0]) {
  return {
    queryKey: getMethodsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMethods<
  TData = Extract<Awaited<ReturnType<typeof client.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.methods.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.methods.get>>, { error: null }>['data'],
          ReturnType<typeof getMethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMethodsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.methods.get({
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

export function getPostMethodsReloadMutationKey() {
  return ['methods', '/methods/reload', 'POST'] as const
}

export function getPostMethodsReloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.methods.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.methods.reload.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.methods.reload.post>[0]
      options?: Parameters<typeof client.methods.reload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMethodsReloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.methods.reload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMethodsReload<
  TError = Exclude<Awaited<ReturnType<typeof client.methods.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.methods.reload.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.methods.reload.post>[0]
            options?: Parameters<typeof client.methods.reload.post>[1]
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
  const mutationDefaults = getPostMethodsReloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNodesQueryKey(options?: Parameters<typeof client.nodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes', keyArgs] as const
}

export function getNodesQueryOptions(options?: Parameters<typeof client.nodes.get>[0]) {
  return {
    queryKey: getNodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodes<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
          ReturnType<typeof getNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nodes.get({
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

export function getPutNodesMutationKey() {
  return ['nodes', '/nodes', 'PUT'] as const
}

export function getPutNodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nodes.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.nodes.put>[0]
      options?: Parameters<typeof client.nodes.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNodes<
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.nodes.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.nodes.put>[0]
            options?: Parameters<typeof client.nodes.put>[1]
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
  const mutationDefaults = getPutNodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNodesApplyPolicyMutationKey() {
  return ['nodes', '/nodes/applyPolicy', 'POST'] as const
}

export function getPostNodesApplyPolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.applyPolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nodes.applyPolicy.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.nodes.applyPolicy.post>[0]
      options?: Parameters<typeof client.nodes.applyPolicy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesApplyPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes.applyPolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesApplyPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.applyPolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.nodes.applyPolicy.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.nodes.applyPolicy.post>[0]
            options?: Parameters<typeof client.nodes.applyPolicy.post>[1]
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
  const mutationDefaults = getPostNodesApplyPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNodesPendingQueryKey(options?: Parameters<typeof client.nodes.pending.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes/pending', keyArgs] as const
}

export function getNodesPendingQueryOptions(
  options?: Parameters<typeof client.nodes.pending.get>[0],
) {
  return {
    queryKey: getNodesPendingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nodes.pending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodesPending<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.pending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.pending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nodes.pending.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nodes.pending.get>>, { error: null }>['data'],
          ReturnType<typeof getNodesPendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.pending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodesPendingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nodes.pending.get({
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

export function getPostNodesPendingNodeIdMutationKey() {
  return ['nodes', '/nodes/pending/{nodeId}', 'POST'] as const
}

export function getPostNodesPendingNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes.pending>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.nodes.pending>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes.pending>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.nodes.pending>['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes.pending>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesPendingNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes.pending(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesPendingNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes.pending>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes.pending>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes.pending>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.nodes.pending>['post']>[0]
            options?: Parameters<ReturnType<typeof client.nodes.pending>['post']>[1]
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
  const mutationDefaults = getPostNodesPendingNodeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNodesStatusQueryKey(options: Parameters<typeof client.nodes.status.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes/status', keyArgs] as const
}

export function getNodesStatusQueryOptions(options: Parameters<typeof client.nodes.status.get>[0]) {
  return {
    queryKey: getNodesStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nodes.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodesStatus<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nodes.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nodes.status.get>>, { error: null }>['data'],
          ReturnType<typeof getNodesStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nodes.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodesStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nodes.status.get({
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

export function getNodesNodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes/{nodeId}', toValue(params), keyArgs] as const
}

export function getNodesNodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNodesNodeIdMutationKey() {
  return ['nodes', '/nodes/{nodeId}', 'POST'] as const
}

export function getPostNodesNodeIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.nodes>['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.nodes>['post']>[0]
            options?: Parameters<ReturnType<typeof client.nodes>['post']>[1]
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
  const mutationDefaults = getPostNodesNodeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteNodesNodeIdMutationKey() {
  return ['nodes', '/nodes/{nodeId}', 'DELETE'] as const
}

export function getDeleteNodesNodeIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.nodes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNodesNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNodesNodeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.nodes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.nodes>['delete']>[1]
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
  const mutationDefaults = getDeleteNodesNodeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNodesNodeIdApplyPolicyMutationKey() {
  return ['nodes', '/nodes/{nodeId}/applyPolicy', 'POST'] as const
}

export function getPostNodesNodeIdApplyPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['applyPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['applyPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.nodes>['applyPolicy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['applyPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIdApplyPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(toValue(params)).applyPolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeIdApplyPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['applyPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['applyPolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.nodes>['applyPolicy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.nodes>['applyPolicy']['post']>[1]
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
  const mutationDefaults = getPostNodesNodeIdApplyPolicyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNodesNodeIdFetchDataMutationKey() {
  return ['nodes', '/nodes/{nodeId}/fetchData', 'POST'] as const
}

export function getPostNodesNodeIdFetchDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['fetchData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['fetchData']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.nodes>['fetchData']['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['fetchData']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIdFetchDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(toValue(params)).fetchData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeIdFetchData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['fetchData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['fetchData']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.nodes>['fetchData']['post']>[0]
            options?: Parameters<ReturnType<typeof client.nodes>['fetchData']['post']>[1]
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
  const mutationDefaults = getPostNodesNodeIdFetchDataMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNodesNodeIdFetchDataDatasourceIdMutationKey() {
  return ['nodes', '/nodes/{nodeId}/fetchData/{datasourceId}', 'POST'] as const
}

export function getPostNodesNodeIdFetchDataDatasourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['fetchData']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIdFetchDataDatasourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .fetchData(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeIdFetchDataDatasourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nodes>['fetchData']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']
            >[1]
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
  const mutationDefaults = getPostNodesNodeIdFetchDataDatasourceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNodesNodeIdInheritedPropertiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
) {
  return ['nodes', '/nodes/{nodeId}/inheritedProperties', toValue(params)] as const
}

export function getNodesNodeIdInheritedPropertiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['inheritedProperties']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIdInheritedPropertiesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .inheritedProperties.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIdInheritedProperties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['inheritedProperties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['inheritedProperties']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['inheritedProperties']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['inheritedProperties']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIdInheritedPropertiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['inheritedProperties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIdInheritedPropertiesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .inheritedProperties.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getParametersQueryKey() {
  return ['parameters', '/parameters'] as const
}

export function getParametersQueryOptions(options?: Parameters<typeof client.parameters.get>[0]) {
  return {
    queryKey: getParametersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.parameters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useParameters<
  TData = Extract<Awaited<ReturnType<typeof client.parameters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parameters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.parameters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.parameters.get>>, { error: null }>['data'],
          ReturnType<typeof getParametersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.parameters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getParametersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.parameters.get({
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

export function getPutParametersMutationKey() {
  return ['parameters', '/parameters', 'PUT'] as const
}

export function getPutParametersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.parameters.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.parameters.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.parameters.put>[0]
      options?: Parameters<typeof client.parameters.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.parameters.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutParameters<
  TError = Exclude<Awaited<ReturnType<typeof client.parameters.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.parameters.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.parameters.put>[0]
            options?: Parameters<typeof client.parameters.put>[1]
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
  const mutationDefaults = getPutParametersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getParametersParameterIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.parameters>[0]>,
) {
  return ['parameters', '/parameters/{parameterId}', toValue(params)] as const
}

export function getParametersParameterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.parameters>[0]>,
  options?: Parameters<ReturnType<typeof client.parameters>['get']>[0],
) {
  return {
    queryKey: computed(() => getParametersParameterIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .parameters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useParametersParameterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.parameters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.parameters>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.parameters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.parameters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.parameters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getParametersParameterIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.parameters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getParametersParameterIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .parameters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostParametersParameterIdMutationKey() {
  return ['parameters', '/parameters/{parameterId}', 'POST'] as const
}

export function getPostParametersParameterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.parameters>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.parameters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.parameters>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.parameters>['post']>[0]
      options?: Parameters<ReturnType<typeof client.parameters>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostParametersParameterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.parameters(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostParametersParameterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.parameters>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.parameters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.parameters>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.parameters>['post']>[0]
            options?: Parameters<ReturnType<typeof client.parameters>['post']>[1]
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
  const mutationDefaults = getPostParametersParameterIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteParametersParameterIdMutationKey() {
  return ['parameters', '/parameters/{parameterId}', 'DELETE'] as const
}

export function getDeleteParametersParameterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.parameters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.parameters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.parameters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.parameters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.parameters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteParametersParameterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.parameters(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteParametersParameterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.parameters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.parameters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.parameters>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.parameters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.parameters>['delete']>[1]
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
  const mutationDefaults = getDeleteParametersParameterIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRulesQueryKey() {
  return ['rules', '/rules'] as const
}

export function getRulesQueryOptions(options?: Parameters<typeof client.rules.get>[0]) {
  return {
    queryKey: getRulesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRules<
  TData = Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
          ReturnType<typeof getRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRulesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rules.get({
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

export function getPutRulesMutationKey() {
  return ['rules', '/rules', 'PUT'] as const
}

export function getPutRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rules.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rules.put>[0]
      options?: Parameters<typeof client.rules.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRules<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rules.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rules.put>[0]
            options?: Parameters<typeof client.rules.put>[1]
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
  const mutationDefaults = getPutRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutRulesCategoriesMutationKey() {
  return ['rules', '/rules/categories', 'PUT'] as const
}

export function getPutRulesCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.categories.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rules.categories.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rules.categories.put>[0]
      options?: Parameters<typeof client.rules.categories.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRulesCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules.categories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRulesCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.categories.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rules.categories.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rules.categories.put>[0]
            options?: Parameters<typeof client.rules.categories.put>[1]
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
  const mutationDefaults = getPutRulesCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRulesCategoriesRuleCategoryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rules.categories>[0]>,
) {
  return ['rules', '/rules/categories/{ruleCategoryId}', toValue(params)] as const
}

export function getRulesCategoriesRuleCategoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rules.categories>[0]>,
  options?: Parameters<ReturnType<typeof client.rules.categories>['get']>[0],
) {
  return {
    queryKey: computed(() => getRulesCategoriesRuleCategoryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rules
        .categories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRulesCategoriesRuleCategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rules.categories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules.categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules.categories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRulesCategoriesRuleCategoryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRulesCategoriesRuleCategoryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rules
          .categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRulesCategoriesRuleCategoryIdMutationKey() {
  return ['rules', '/rules/categories/{ruleCategoryId}', 'POST'] as const
}

export function getPostRulesCategoriesRuleCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rules.categories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rules.categories>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rules.categories>['post']>[0]
      options?: Parameters<ReturnType<typeof client.rules.categories>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRulesCategoriesRuleCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules.categories(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRulesCategoriesRuleCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rules.categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules.categories>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rules.categories>['post']>[0]
            options?: Parameters<ReturnType<typeof client.rules.categories>['post']>[1]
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
  const mutationDefaults = getPostRulesCategoriesRuleCategoryIdMutationOptions<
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

export function getDeleteRulesCategoriesRuleCategoryIdMutationKey() {
  return ['rules', '/rules/categories/{ruleCategoryId}', 'DELETE'] as const
}

export function getDeleteRulesCategoriesRuleCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rules.categories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rules.categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rules.categories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.rules.categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRulesCategoriesRuleCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules.categories(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRulesCategoriesRuleCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rules.categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules.categories>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.rules.categories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.rules.categories>['delete']>[1]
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
  const mutationDefaults = getDeleteRulesCategoriesRuleCategoryIdMutationOptions<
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

export function getRulesTreeQueryKey() {
  return ['rules', '/rules/tree'] as const
}

export function getRulesTreeQueryOptions(options?: Parameters<typeof client.rules.tree.get>[0]) {
  return {
    queryKey: getRulesTreeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rules.tree.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRulesTree<
  TData = Extract<Awaited<ReturnType<typeof client.rules.tree.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.tree.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rules.tree.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rules.tree.get>>, { error: null }>['data'],
          ReturnType<typeof getRulesTreeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.tree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRulesTreeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rules.tree.get({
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

export function getRulesRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
) {
  return ['rules', '/rules/{ruleId}', toValue(params)] as const
}

export function getRulesRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  options?: Parameters<ReturnType<typeof client.rules>['get']>[0],
) {
  return {
    queryKey: computed(() => getRulesRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRulesRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRulesRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRulesRuleIdMutationKey() {
  return ['rules', '/rules/{ruleId}', 'POST'] as const
}

export function getPostRulesRuleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rules>['post']>[0]
      options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRulesRuleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rules>['post']>[0]
            options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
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
  const mutationDefaults = getPostRulesRuleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRulesRuleIdMutationKey() {
  return ['rules', '/rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteRulesRuleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRulesRuleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.rules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.rules>['delete']>[1]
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
  const mutationDefaults = getDeleteRulesRuleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostScaleoutrelayDemoteNodeIdMutationKey() {
  return ['scaleoutrelay', '/scaleoutrelay/demote/{nodeId}', 'POST'] as const
}

export function getPostScaleoutrelayDemoteNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.demote>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.scaleoutrelay.demote>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.demote>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scaleoutrelay.demote>['post']>[0]
      options?: Parameters<ReturnType<typeof client.scaleoutrelay.demote>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScaleoutrelayDemoteNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scaleoutrelay.demote(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScaleoutrelayDemoteNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.demote>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scaleoutrelay.demote>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.demote>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.scaleoutrelay.demote>['post']>[0]
            options?: Parameters<ReturnType<typeof client.scaleoutrelay.demote>['post']>[1]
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
  const mutationDefaults = getPostScaleoutrelayDemoteNodeIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostScaleoutrelayPromoteNodeIdMutationKey() {
  return ['scaleoutrelay', '/scaleoutrelay/promote/{nodeId}', 'POST'] as const
}

export function getPostScaleoutrelayPromoteNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.promote>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.scaleoutrelay.promote>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.promote>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scaleoutrelay.promote>['post']>[0]
      options?: Parameters<ReturnType<typeof client.scaleoutrelay.promote>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScaleoutrelayPromoteNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scaleoutrelay
        .promote(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScaleoutrelayPromoteNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.promote>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scaleoutrelay.promote>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.promote>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.scaleoutrelay.promote>['post']>[0]
            options?: Parameters<ReturnType<typeof client.scaleoutrelay.promote>['post']>[1]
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
  const mutationDefaults = getPostScaleoutrelayPromoteNodeIdMutationOptions<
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

export function getSecretIndexQueryKey() {
  return ['secret', '/secret/'] as const
}

export function getSecretIndexQueryOptions(options?: Parameters<typeof client.secret.get>[0]) {
  return {
    queryKey: getSecretIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.secret.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSecretIndex<
  TData = Extract<Awaited<ReturnType<typeof client.secret.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secret.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.secret.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.secret.get>>, { error: null }>['data'],
          ReturnType<typeof getSecretIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secret.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSecretIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.secret.get({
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

export function getPutSecretIndexMutationKey() {
  return ['secret', '/secret/', 'PUT'] as const
}

export function getPutSecretIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.secret.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.secret.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.secret.put>[0]
      options?: Parameters<typeof client.secret.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSecretIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secret.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSecretIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.secret.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.secret.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.secret.put>[0]
            options?: Parameters<typeof client.secret.put>[1]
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
  const mutationDefaults = getPutSecretIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSecretIndexMutationKey() {
  return ['secret', '/secret/', 'POST'] as const
}

export function getPostSecretIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.secret.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.secret.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.secret.post>[0]
      options?: Parameters<typeof client.secret.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecretIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secret.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecretIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.secret.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.secret.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.secret.post>[0]
            options?: Parameters<typeof client.secret.post>[1]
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
  const mutationDefaults = getPostSecretIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecretNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.secret>[0]>,
) {
  return ['secret', '/secret/{name}', toValue(params)] as const
}

export function getSecretNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.secret>[0]>,
  options?: Parameters<ReturnType<typeof client.secret>['get']>[0],
) {
  return {
    queryKey: computed(() => getSecretNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .secret(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSecretName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secret>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secret>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.secret>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secret>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secret>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSecretNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.secret>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSecretNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .secret(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSecretNameMutationKey() {
  return ['secret', '/secret/{name}', 'DELETE'] as const
}

export function getDeleteSecretNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secret>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.secret>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secret>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.secret>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.secret>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSecretNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secret(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSecretName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secret>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.secret>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secret>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.secret>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.secret>['delete']>[1]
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
  const mutationDefaults = getDeleteSecretNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsQueryKey() {
  return ['settings', '/settings'] as const
}

export function getSettingsQueryOptions(options?: Parameters<typeof client.settings.get>[0]) {
  return {
    queryKey: getSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.get({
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

export function getSettingsAllowedNetworksNodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.allowed_networks>[0]>,
) {
  return ['settings', '/settings/allowed_networks/{nodeId}', toValue(params)] as const
}

export function getSettingsAllowedNetworksNodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.allowed_networks>[0]>,
  options?: Parameters<ReturnType<typeof client.settings.allowed_networks>['get']>[0],
) {
  return {
    queryKey: computed(() => getSettingsAllowedNetworksNodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings
        .allowed_networks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsAllowedNetworksNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.allowed_networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsAllowedNetworksNodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings.allowed_networks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSettingsAllowedNetworksNodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings
          .allowed_networks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSettingsAllowedNetworksNodeIdMutationKey() {
  return ['settings', '/settings/allowed_networks/{nodeId}', 'POST'] as const
}

export function getPostSettingsAllowedNetworksNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.allowed_networks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.settings.allowed_networks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.settings.allowed_networks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsAllowedNetworksNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings
        .allowed_networks(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsAllowedNetworksNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.allowed_networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.settings.allowed_networks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.settings.allowed_networks>['post']>[1]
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
  const mutationDefaults = getPostSettingsAllowedNetworksNodeIdMutationOptions<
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

export function getPostSettingsAllowedNetworksNodeIdDiffMutationKey() {
  return ['settings', '/settings/allowed_networks/{nodeId}/diff', 'POST'] as const
}

export function getPostSettingsAllowedNetworksNodeIdDiffMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.allowed_networks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>[0]
      options?: Parameters<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsAllowedNetworksNodeIdDiffMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings
        .allowed_networks(toValue(params))
        .diff.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsAllowedNetworksNodeIdDiff<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.allowed_networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.settings.allowed_networks>['diff']['post']
            >[1]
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
  const mutationDefaults = getPostSettingsAllowedNetworksNodeIdDiffMutationOptions<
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

export function getSettingsSettingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.settings>[0]>,
) {
  return ['settings', '/settings/{settingId}', toValue(params)] as const
}

export function getSettingsSettingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.settings>[0]>,
  options?: Parameters<ReturnType<typeof client.settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getSettingsSettingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsSettingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsSettingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSettingsSettingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSettingsSettingIdMutationKey() {
  return ['settings', '/settings/{settingId}', 'POST'] as const
}

export function getPostSettingsSettingIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.settings>['post']>[0]
      options?: Parameters<ReturnType<typeof client.settings>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsSettingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsSettingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.settings>['post']>[0]
            options?: Parameters<ReturnType<typeof client.settings>['post']>[1]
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
  const mutationDefaults = getPostSettingsSettingIdMutationOptions<TError, TOnMutateResult>(params)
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

export function getStatusQueryOptions(options?: Parameters<typeof client.status.get>[0]) {
  return {
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.get({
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

export function getSystemArchivesArchiveKindQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.system.archives>[0]>,
) {
  return ['system', '/system/archives/{archiveKind}', toValue(params)] as const
}

export function getSystemArchivesArchiveKindQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.system.archives>[0]>,
  options?: Parameters<ReturnType<typeof client.system.archives>['get']>[0],
) {
  return {
    queryKey: computed(() => getSystemArchivesArchiveKindQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system
        .archives(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSystemArchivesArchiveKind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.system.archives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.archives>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.archives>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.archives>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.archives>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemArchivesArchiveKindQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.system.archives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSystemArchivesArchiveKindQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system
          .archives(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSystemArchivesArchiveKindMutationKey() {
  return ['system', '/system/archives/{archiveKind}', 'POST'] as const
}

export function getPostSystemArchivesArchiveKindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.archives>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.system.archives>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.system.archives>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.system.archives>['post']>[0]
      options?: Parameters<ReturnType<typeof client.system.archives>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemArchivesArchiveKindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.archives(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemArchivesArchiveKind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.archives>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.archives>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.archives>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.system.archives>['post']>[0]
            options?: Parameters<ReturnType<typeof client.system.archives>['post']>[1]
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
  const mutationDefaults = getPostSystemArchivesArchiveKindMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSystemArchivesArchiveKindRestoreArchiveRestoreKindMutationKey() {
  return ['system', '/system/archives/{archiveKind}/restore/{archiveRestoreKind}', 'POST'] as const
}

export function getPostSystemArchivesArchiveKindRestoreArchiveRestoreKindMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.archives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.archives>['restore']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemArchivesArchiveKindRestoreArchiveRestoreKindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system
        .archives(toValue(params))
        .restore(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemArchivesArchiveKindRestoreArchiveRestoreKind<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.archives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.archives>['restore']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']
            >[1]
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
  const mutationDefaults = getPostSystemArchivesArchiveKindRestoreArchiveRestoreKindMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSystemArchivesArchiveKindZipCommitIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.system.archives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.archives>['zip']>[0]>,
) {
  return [
    'system',
    '/system/archives/{archiveKind}/zip/{commitId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSystemArchivesArchiveKindZipCommitIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.system.archives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.archives>['zip']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSystemArchivesArchiveKindZipCommitIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system
        .archives(toValue(params))
        .zip(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSystemArchivesArchiveKindZipCommitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.system.archives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.system.archives>['zip']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemArchivesArchiveKindZipCommitIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSystemArchivesArchiveKindZipCommitIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system
          .archives(toValue(params))
          .zip(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSystemHealthcheckQueryKey() {
  return ['system', '/system/healthcheck'] as const
}

export function getSystemHealthcheckQueryOptions(
  options?: Parameters<typeof client.system.healthcheck.get>[0],
) {
  return {
    queryKey: getSystemHealthcheckQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.healthcheck.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemHealthcheck<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.healthcheck.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.healthcheck.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.healthcheck.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.system.healthcheck.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemHealthcheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.healthcheck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemHealthcheckQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.healthcheck.get({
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

export function getSystemInfoQueryKey() {
  return ['system', '/system/info'] as const
}

export function getSystemInfoQueryOptions(options?: Parameters<typeof client.system.info.get>[0]) {
  return {
    queryKey: getSystemInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemInfo<
  TData = Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.info.get({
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

export function getPostSystemMaintenancePurgeSoftwareMutationKey() {
  return ['system', '/system/maintenance/purgeSoftware', 'POST'] as const
}

export function getPostSystemMaintenancePurgeSoftwareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.system.maintenance.purgeSoftware.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.system.maintenance.purgeSoftware.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.system.maintenance.purgeSoftware.post>[0]
      options?: Parameters<typeof client.system.maintenance.purgeSoftware.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemMaintenancePurgeSoftwareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.maintenance.purgeSoftware.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemMaintenancePurgeSoftware<
  TError = Exclude<
    Awaited<ReturnType<typeof client.system.maintenance.purgeSoftware.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.maintenance.purgeSoftware.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.system.maintenance.purgeSoftware.post>[0]
            options?: Parameters<typeof client.system.maintenance.purgeSoftware.post>[1]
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
  const mutationDefaults = getPostSystemMaintenancePurgeSoftwareMutationOptions<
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

export function getPostSystemRegeneratePoliciesMutationKey() {
  return ['system', '/system/regenerate/policies', 'POST'] as const
}

export function getPostSystemRegeneratePoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.system.regenerate.policies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.system.regenerate.policies.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.system.regenerate.policies.post>[0]
      options?: Parameters<typeof client.system.regenerate.policies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemRegeneratePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.regenerate.policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemRegeneratePolicies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.system.regenerate.policies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.regenerate.policies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.system.regenerate.policies.post>[0]
            options?: Parameters<typeof client.system.regenerate.policies.post>[1]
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
  const mutationDefaults = getPostSystemRegeneratePoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSystemReloadMutationKey() {
  return ['system', '/system/reload', 'POST'] as const
}

export function getPostSystemReloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.reload.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.system.reload.post>[0]
      options?: Parameters<typeof client.system.reload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemReloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.reload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemReload<
  TError = Exclude<Awaited<ReturnType<typeof client.system.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.system.reload.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.system.reload.post>[0]
            options?: Parameters<typeof client.system.reload.post>[1]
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
  const mutationDefaults = getPostSystemReloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSystemReloadGroupsMutationKey() {
  return ['system', '/system/reload/groups', 'POST'] as const
}

export function getPostSystemReloadGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.reload.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.reload.groups.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.system.reload.groups.post>[0]
      options?: Parameters<typeof client.system.reload.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemReloadGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.reload.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemReloadGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.system.reload.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.reload.groups.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.system.reload.groups.post>[0]
            options?: Parameters<typeof client.system.reload.groups.post>[1]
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
  const mutationDefaults = getPostSystemReloadGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSystemReloadTechniquesMutationKey() {
  return ['system', '/system/reload/techniques', 'POST'] as const
}

export function getPostSystemReloadTechniquesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.reload.techniques.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.system.reload.techniques.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.system.reload.techniques.post>[0]
      options?: Parameters<typeof client.system.reload.techniques.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemReloadTechniquesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.reload.techniques.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemReloadTechniques<
  TError = Exclude<Awaited<ReturnType<typeof client.system.reload.techniques.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.reload.techniques.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.system.reload.techniques.post>[0]
            options?: Parameters<typeof client.system.reload.techniques.post>[1]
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
  const mutationDefaults = getPostSystemReloadTechniquesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSystemStatusQueryKey() {
  return ['system', '/system/status'] as const
}

export function getSystemStatusQueryOptions(
  options?: Parameters<typeof client.system.status.get>[0],
) {
  return {
    queryKey: getSystemStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemStatus<
  TData = Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.status.get({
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

export function getPostSystemUpdatePoliciesMutationKey() {
  return ['system', '/system/update/policies', 'POST'] as const
}

export function getPostSystemUpdatePoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.update.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.system.update.policies.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.system.update.policies.post>[0]
      options?: Parameters<typeof client.system.update.policies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemUpdatePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.update.policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemUpdatePolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.system.update.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.update.policies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.system.update.policies.post>[0]
            options?: Parameters<typeof client.system.update.policies.post>[1]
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
  const mutationDefaults = getPostSystemUpdatePoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTechniquesQueryKey() {
  return ['techniques', '/techniques'] as const
}

export function getTechniquesQueryOptions(options?: Parameters<typeof client.techniques.get>[0]) {
  return {
    queryKey: getTechniquesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.techniques.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTechniques<
  TData = Extract<Awaited<ReturnType<typeof client.techniques.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.techniques.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.techniques.get>>, { error: null }>['data'],
          ReturnType<typeof getTechniquesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.techniques.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTechniquesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.techniques.get({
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

export function getPutTechniquesMutationKey() {
  return ['techniques', '/techniques', 'PUT'] as const
}

export function getPutTechniquesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.techniques.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.techniques.put>[0]
      options?: Parameters<typeof client.techniques.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTechniquesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.techniques.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTechniques<
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.techniques.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.techniques.put>[0]
            options?: Parameters<typeof client.techniques.put>[1]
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
  const mutationDefaults = getPutTechniquesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTechniquesCategoriesQueryKey() {
  return ['techniques', '/techniques/categories'] as const
}

export function getTechniquesCategoriesQueryOptions(
  options?: Parameters<typeof client.techniques.categories.get>[0],
) {
  return {
    queryKey: getTechniquesCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.techniques.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTechniquesCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.techniques.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.techniques.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.techniques.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTechniquesCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.techniques.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTechniquesCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.techniques.categories.get({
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

export function getPostTechniquesReloadMutationKey() {
  return ['techniques', '/techniques/reload', 'POST'] as const
}

export function getPostTechniquesReloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.techniques.reload.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.techniques.reload.post>[0]
      options?: Parameters<typeof client.techniques.reload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTechniquesReloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.techniques.reload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTechniquesReload<
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.techniques.reload.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.techniques.reload.post>[0]
            options?: Parameters<typeof client.techniques.reload.post>[1]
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
  const mutationDefaults = getPostTechniquesReloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTechniquesVersionsQueryKey() {
  return ['techniques', '/techniques/versions'] as const
}

export function getTechniquesVersionsQueryOptions(
  options?: Parameters<typeof client.techniques.versions.get>[0],
) {
  return {
    queryKey: getTechniquesVersionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.techniques.versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTechniquesVersions<
  TData = Extract<
    Awaited<ReturnType<typeof client.techniques.versions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.techniques.versions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.techniques.versions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTechniquesVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.techniques.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTechniquesVersionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.techniques.versions.get({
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

export function getTechniquesTechniqueIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
) {
  return ['techniques', '/techniques/{techniqueId}', toValue(params)] as const
}

export function getTechniquesTechniqueIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  options?: Parameters<ReturnType<typeof client.techniques>['get']>[0],
) {
  return {
    queryKey: computed(() => getTechniquesTechniqueIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .techniques(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTechniquesTechniqueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.techniques>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.techniques>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.techniques>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.techniques>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTechniquesTechniqueIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.techniques>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTechniquesTechniqueIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .techniques(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTechniquesTechniqueIdDirectivesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
) {
  return ['techniques', '/techniques/{techniqueId}/directives', toValue(params)] as const
}

export function getTechniquesTechniqueIdDirectivesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  options?: Parameters<ReturnType<typeof client.techniques>['directives']['get']>[0],
) {
  return {
    queryKey: computed(() => getTechniquesTechniqueIdDirectivesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .techniques(toValue(params))
        .directives.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTechniquesTechniqueIdDirectives<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.techniques>['directives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.techniques>['directives']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.techniques>['directives']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.techniques>['directives']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTechniquesTechniqueIdDirectivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.techniques>['directives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTechniquesTechniqueIdDirectivesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .techniques(toValue(params))
          .directives.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTechniquesTechniqueIdTechniqueVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
) {
  return [
    'techniques',
    '/techniques/{techniqueId}/{techniqueVersion}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTechniquesTechniqueIdTechniqueVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['get']>[0],
) {
  return {
    queryKey: computed(() => getTechniquesTechniqueIdTechniqueVersionQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .techniques(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTechniquesTechniqueIdTechniqueVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTechniquesTechniqueIdTechniqueVersionQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .techniques(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTechniquesTechniqueIdTechniqueVersionMutationKey() {
  return ['techniques', '/techniques/{techniqueId}/{techniqueVersion}', 'POST'] as const
}

export function getPostTechniquesTechniqueIdTechniqueVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.techniques>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTechniquesTechniqueIdTechniqueVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .techniques(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTechniquesTechniqueIdTechniqueVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.techniques>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['post']>[1]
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
  const mutationDefaults = getPostTechniquesTechniqueIdTechniqueVersionMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTechniquesTechniqueIdTechniqueVersionMutationKey() {
  return ['techniques', '/techniques/{techniqueId}/{techniqueVersion}', 'DELETE'] as const
}

export function getDeleteTechniquesTechniqueIdTechniqueVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTechniquesTechniqueIdTechniqueVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .techniques(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTechniquesTechniqueIdTechniqueVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['delete']>[1]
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
  const mutationDefaults = getDeleteTechniquesTechniqueIdTechniqueVersionMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTechniquesTechniqueIdTechniqueVersionDirectivesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
) {
  return [
    'techniques',
    '/techniques/{techniqueId}/{techniqueVersion}/directives',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTechniquesTechniqueIdTechniqueVersionDirectivesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTechniquesTechniqueIdTechniqueVersionDirectivesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .techniques(toValue(params))(toValue(params2))
        .directives.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTechniquesTechniqueIdTechniqueVersionDirectives<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionDirectivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTechniquesTechniqueIdTechniqueVersionDirectivesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .techniques(toValue(params))(toValue(params2))
          .directives.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTechniquesTechniqueIdTechniqueVersionResourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
) {
  return [
    'techniques',
    '/techniques/{techniqueId}/{techniqueVersion}/resources',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTechniquesTechniqueIdTechniqueVersionResourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTechniquesTechniqueIdTechniqueVersionResourcesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .techniques(toValue(params))(toValue(params2))
        .resources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTechniquesTechniqueIdTechniqueVersionResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionResourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTechniquesTechniqueIdTechniqueVersionResourcesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .techniques(toValue(params))(toValue(params2))
          .resources.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTechniquesTechniqueIdTechniqueVersionRevisionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
) {
  return [
    'techniques',
    '/techniques/{techniqueId}/{techniqueVersion}/revisions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTechniquesTechniqueIdTechniqueVersionRevisionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTechniquesTechniqueIdTechniqueVersionRevisionsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .techniques(toValue(params))(toValue(params2))
        .revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTechniquesTechniqueIdTechniqueVersionRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.techniques>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.techniques>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionRevisionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTechniquesTechniqueIdTechniqueVersionRevisionsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .techniques(toValue(params))(toValue(params2))
          .revisions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUsermanagementMutationKey() {
  return ['usermanagement', '/usermanagement', 'POST'] as const
}

export function getPostUsermanagementMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.usermanagement.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.usermanagement.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.usermanagement.post>[0]
      options?: Parameters<typeof client.usermanagement.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsermanagementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usermanagement.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsermanagement<
  TError = Exclude<Awaited<ReturnType<typeof client.usermanagement.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.usermanagement.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.usermanagement.post>[0]
            options?: Parameters<typeof client.usermanagement.post>[1]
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
  const mutationDefaults = getPostUsermanagementMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsermanagementRolesQueryKey() {
  return ['usermanagement', '/usermanagement/roles'] as const
}

export function getUsermanagementRolesQueryOptions(
  options?: Parameters<typeof client.usermanagement.roles.get>[0],
) {
  return {
    queryKey: getUsermanagementRolesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.usermanagement.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsermanagementRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.usermanagement.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usermanagement.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.usermanagement.roles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.usermanagement.roles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsermanagementRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usermanagement.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsermanagementRolesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.usermanagement.roles.get({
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

export function getPostUsermanagementUpdateUsernameMutationKey() {
  return ['usermanagement', '/usermanagement/update/{username}', 'POST'] as const
}

export function getPostUsermanagementUpdateUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usermanagement.update>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.usermanagement.update>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.usermanagement.update>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.usermanagement.update>['post']>[0]
      options?: Parameters<ReturnType<typeof client.usermanagement.update>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsermanagementUpdateUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usermanagement
        .update(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsermanagementUpdateUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usermanagement.update>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.usermanagement.update>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.usermanagement.update>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.usermanagement.update>['post']>[0]
            options?: Parameters<ReturnType<typeof client.usermanagement.update>['post']>[1]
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
  const mutationDefaults = getPostUsermanagementUpdateUsernameMutationOptions<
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

export function getUsermanagementUsersQueryKey() {
  return ['usermanagement', '/usermanagement/users'] as const
}

export function getUsermanagementUsersQueryOptions(
  options?: Parameters<typeof client.usermanagement.users.get>[0],
) {
  return {
    queryKey: getUsermanagementUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.usermanagement.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsermanagementUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.usermanagement.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usermanagement.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.usermanagement.users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.usermanagement.users.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsermanagementUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usermanagement.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsermanagementUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.usermanagement.users.get({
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

export function getUsermanagementUsersReloadQueryKey() {
  return ['usermanagement', '/usermanagement/users/reload'] as const
}

export function getUsermanagementUsersReloadQueryOptions(
  options?: Parameters<typeof client.usermanagement.users.reload.get>[0],
) {
  return {
    queryKey: getUsermanagementUsersReloadQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.usermanagement.users.reload.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsermanagementUsersReload<
  TData = Extract<
    Awaited<ReturnType<typeof client.usermanagement.users.reload.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.usermanagement.users.reload.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.usermanagement.users.reload.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.usermanagement.users.reload.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsermanagementUsersReloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usermanagement.users.reload.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsermanagementUsersReloadQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.usermanagement.users.reload.get({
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

export function getDeleteUsermanagementUsernameMutationKey() {
  return ['usermanagement', '/usermanagement/{username}', 'DELETE'] as const
}

export function getDeleteUsermanagementUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usermanagement>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.usermanagement>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.usermanagement>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.usermanagement>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.usermanagement>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsermanagementUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usermanagement(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsermanagementUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usermanagement>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.usermanagement>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.usermanagement>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.usermanagement>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.usermanagement>['delete']>[1]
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
  const mutationDefaults = getDeleteUsermanagementUsernameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersQueryKey() {
  return ['users', '/users'] as const
}

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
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

export function getPostValidatedUsersMutationKey() {
  return ['validatedUsers', '/validatedUsers', 'POST'] as const
}

export function getPostValidatedUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.validatedUsers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.validatedUsers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.validatedUsers.post>[0]
      options?: Parameters<typeof client.validatedUsers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostValidatedUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.validatedUsers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostValidatedUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.validatedUsers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.validatedUsers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.validatedUsers.post>[0]
            options?: Parameters<typeof client.validatedUsers.post>[1]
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
  const mutationDefaults = getPostValidatedUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteValidatedUsersUsernameMutationKey() {
  return ['validatedUsers', '/validatedUsers/{username}', 'DELETE'] as const
}

export function getDeleteValidatedUsersUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.validatedUsers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.validatedUsers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.validatedUsers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.validatedUsers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.validatedUsers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteValidatedUsersUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.validatedUsers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteValidatedUsersUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.validatedUsers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.validatedUsers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.validatedUsers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.validatedUsers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.validatedUsers>['delete']>[1]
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
  const mutationDefaults = getDeleteValidatedUsersUsernameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
