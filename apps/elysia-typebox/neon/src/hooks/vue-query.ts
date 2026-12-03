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

export function getApiKeysKey() {
  return ['api_keys'] as const
}

export function getConsumptionHistoryKey() {
  return ['consumption_history'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getRegionsKey() {
  return ['regions'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getApiKeysQueryKey() {
  return ['api_keys', '/api_keys'] as const
}

export function getApiKeysQueryOptions(options?: Parameters<typeof client.api_keys.get>[0]) {
  return {
    queryKey: getApiKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiKeys<
  TData = Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
          ReturnType<typeof getApiKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api_keys.get({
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

export function getPostApiKeysMutationKey() {
  return ['api_keys', '/api_keys', 'POST'] as const
}

export function getPostApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api_keys.post>[0]
      options?: Parameters<typeof client.api_keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api_keys.post>[0]
            options?: Parameters<typeof client.api_keys.post>[1]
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
  const mutationDefaults = getPostApiKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiKeysKeyIdMutationKey() {
  return ['api_keys', '/api_keys/{key_id}', 'DELETE'] as const
}

export function getDeleteApiKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api_keys>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api_keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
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
  const mutationDefaults = getDeleteApiKeysKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdOperationsOperationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['operations']>[0]>,
) {
  return [
    'projects',
    '/projects/{project_id}/operations/{operation_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdOperationsOperationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['operations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdOperationsOperationIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .operations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdOperationsOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['operations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdOperationsOperationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdOperationsOperationIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .operations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsQueryKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
}

export function getProjectsQueryOptions(options?: Parameters<typeof client.projects.get>[0]) {
  return {
    queryKey: getProjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.projects.get({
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

export function getPostProjectsMutationKey() {
  return ['projects', '/projects', 'POST'] as const
}

export function getPostProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.projects.post>[0]
      options?: Parameters<typeof client.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.projects.post>[0]
            options?: Parameters<typeof client.projects.post>[1]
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
  const mutationDefaults = getPostProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsSharedQueryKey(
  options?: Parameters<typeof client.projects.shared.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/shared', keyArgs] as const
}

export function getProjectsSharedQueryOptions(
  options?: Parameters<typeof client.projects.shared.get>[0],
) {
  return {
    queryKey: getProjectsSharedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.projects.shared.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsShared<
  TData = Extract<Awaited<ReturnType<typeof client.projects.shared.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.shared.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.projects.shared.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.projects.shared.get>>, { error: null }>['data'],
          ReturnType<typeof getProjectsSharedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.shared.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProjectsSharedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.projects.shared.get({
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

export function getProjectsProjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{project_id}', toValue(params)] as const
}

export function getProjectsProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdMutationKey() {
  return ['projects', '/projects/{project_id}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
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
  const mutationDefaults = getDeleteProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchProjectsProjectIdMutationKey() {
  return ['projects', '/projects/{project_id}', 'PATCH'] as const
}

export function getPatchProjectsProjectIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['patch']>[1]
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
  const mutationDefaults = getPatchProjectsProjectIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_id}/operations', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['operations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['operations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{project_id}/permissions', toValue(params)] as const
}

export function getProjectsProjectIdPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdPermissionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdPermissionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdPermissionsMutationKey() {
  return ['projects', '/projects/{project_id}/permissions', 'POST'] as const
}

export function getPostProjectsProjectIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['permissions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['permissions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['permissions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['permissions']['post']>[1]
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
  const mutationDefaults = getPostProjectsProjectIdPermissionsMutationOptions<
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

export function getDeleteProjectsProjectIdPermissionsPermissionIdMutationKey() {
  return ['projects', '/projects/{project_id}/permissions/{permission_id}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdPermissionsPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['permissions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdPermissionsPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .permissions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdPermissionsPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['permissions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdPermissionsPermissionIdMutationOptions<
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

export function getProjectsProjectIdJwksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{project_id}/jwks', toValue(params)] as const
}

export function getProjectsProjectIdJwksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['jwks']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdJwksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .jwks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdJwks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdJwksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['jwks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdJwksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .jwks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdJwksMutationKey() {
  return ['projects', '/projects/{project_id}/jwks', 'POST'] as const
}

export function getPostProjectsProjectIdJwksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['jwks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['jwks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdJwksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).jwks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdJwks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['jwks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['jwks']['post']>[1]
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
  const mutationDefaults = getPostProjectsProjectIdJwksMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteProjectsProjectIdJwksJwksIdMutationKey() {
  return ['projects', '/projects/{project_id}/jwks/{jwks_id}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdJwksJwksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['jwks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdJwksJwksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .jwks(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdJwksJwksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['jwks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdJwksJwksIdMutationOptions<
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

export function getProjectsProjectIdConnectionUriQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options: Parameters<ReturnType<typeof client.projects>['connection_uri']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_id}/connection_uri', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdConnectionUriQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options: Parameters<ReturnType<typeof client.projects>['connection_uri']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdConnectionUriQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .connection_uri.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdConnectionUri<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['connection_uri']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['connection_uri']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['connection_uri']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['connection_uri']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdConnectionUriQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.projects>['connection_uri']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdConnectionUriQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .connection_uri.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdBranchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_id}/branches', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdBranchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['branches']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdBranchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdBranchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdBranchesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .branches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdBranchesMutationKey() {
  return ['projects', '/projects/{project_id}/branches', 'POST'] as const
}

export function getPostProjectsProjectIdBranchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['branches']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['branches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdBranchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).branches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['branches']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['branches']['post']>[1]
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
  const mutationDefaults = getPostProjectsProjectIdBranchesMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectIdBranchesCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['branches']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_id}/branches/count', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdBranchesCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['branches']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdBranchesCountQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdBranchesCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['count']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdBranchesCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['branches']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdBranchesCountQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .branches.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdBranchesBranchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
) {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdBranchesBranchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdBranchesBranchIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdBranchesBranchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdBranchesBranchIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdBranchesBranchIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .branches(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdBranchesBranchIdMutationKey() {
  return ['projects', '/projects/{project_id}/branches/{branch_id}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdBranchesBranchIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdBranchesBranchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdBranchesBranchId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdBranchesBranchIdMutationOptions<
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

export function getPatchProjectsProjectIdBranchesBranchIdMutationKey() {
  return ['projects', '/projects/{project_id}/branches/{branch_id}', 'PATCH'] as const
}

export function getPatchProjectsProjectIdBranchesBranchIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdBranchesBranchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectIdBranchesBranchId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['patch']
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
  const mutationDefaults = getPatchProjectsProjectIdBranchesBranchIdMutationOptions<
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

export function getPostProjectsProjectIdBranchesBranchIdRestoreMutationKey() {
  return ['projects', '/projects/{project_id}/branches/{branch_id}/restore', 'POST'] as const
}

export function getPostProjectsProjectIdBranchesBranchIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdBranchesBranchIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdBranchesBranchIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']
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
  const mutationDefaults = getPostProjectsProjectIdBranchesBranchIdRestoreMutationOptions<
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

export function getProjectsProjectIdBranchesBranchIdSchemaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/schema',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdBranchesBranchIdSchemaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdBranchesBranchIdSchemaQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .schema.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdBranchesBranchIdSchema<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdBranchesBranchIdSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdBranchesBranchIdSchemaQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .branches(toValue(params2))
          .schema.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdBranchesBranchIdCompareSchemaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/compare_schema',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdBranchesBranchIdCompareSchemaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdBranchesBranchIdCompareSchemaQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .compare_schema.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdBranchesBranchIdCompareSchema<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdBranchesBranchIdCompareSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdBranchesBranchIdCompareSchemaQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .branches(toValue(params2))
          .compare_schema.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdBranchesBranchIdSetAsDefaultMutationKey() {
  return ['projects', '/projects/{project_id}/branches/{branch_id}/set_as_default', 'POST'] as const
}

export function getPostProjectsProjectIdBranchesBranchIdSetAsDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdBranchesBranchIdSetAsDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .set_as_default.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdBranchesBranchIdSetAsDefault<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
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
  const mutationDefaults = getPostProjectsProjectIdBranchesBranchIdSetAsDefaultMutationOptions<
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

export function getProjectsProjectIdBranchesBranchIdEndpointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
) {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/endpoints',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdBranchesBranchIdEndpointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdBranchesBranchIdEndpointsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .endpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdBranchesBranchIdEndpoints<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdBranchesBranchIdEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdBranchesBranchIdEndpointsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .branches(toValue(params2))
          .endpoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdBranchesBranchIdDatabasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
) {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/databases',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdBranchesBranchIdDatabasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdBranchesBranchIdDatabasesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .databases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdBranchesBranchIdDatabases<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdBranchesBranchIdDatabasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdBranchesBranchIdDatabasesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .branches(toValue(params2))
          .databases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdBranchesBranchIdDatabasesMutationKey() {
  return ['projects', '/projects/{project_id}/branches/{branch_id}/databases', 'POST'] as const
}

export function getPostProjectsProjectIdBranchesBranchIdDatabasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdBranchesBranchIdDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .databases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdBranchesBranchIdDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']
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
  const mutationDefaults = getPostProjectsProjectIdBranchesBranchIdDatabasesMutationOptions<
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

export function getProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>[0]
  >,
) {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/databases/{database_name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .databases(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdBranchesBranchIdDatabasesDatabaseName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .branches(toValue(params2))
          .databases(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameMutationKey() {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/databases/{database_name}',
    'DELETE',
  ] as const
}

export function getDeleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .databases(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
              >['delete']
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
  const mutationDefaults =
    getDeleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameMutationKey() {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/databases/{database_name}',
    'PATCH',
  ] as const
}

export function getPatchProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .databases(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectIdBranchesBranchIdDatabasesDatabaseName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
              >['patch']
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
  const mutationDefaults =
    getPatchProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdBranchesBranchIdRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
) {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/roles',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdBranchesBranchIdRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdBranchesBranchIdRolesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdBranchesBranchIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdBranchesBranchIdRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdBranchesBranchIdRolesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .branches(toValue(params2))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdBranchesBranchIdRolesMutationKey() {
  return ['projects', '/projects/{project_id}/branches/{branch_id}/roles', 'POST'] as const
}

export function getPostProjectsProjectIdBranchesBranchIdRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdBranchesBranchIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdBranchesBranchIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']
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
  const mutationDefaults = getPostProjectsProjectIdBranchesBranchIdRolesMutationOptions<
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

export function getProjectsProjectIdBranchesBranchIdRolesRoleNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0]
  >,
) {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/roles/{role_name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getProjectsProjectIdBranchesBranchIdRolesRoleNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdBranchesBranchIdRolesRoleNameQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .roles(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdBranchesBranchIdRolesRoleName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdBranchesBranchIdRolesRoleNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdBranchesBranchIdRolesRoleNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .branches(toValue(params2))
          .roles(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdBranchesBranchIdRolesRoleNameMutationKey() {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/roles/{role_name}',
    'DELETE',
  ] as const
}

export function getDeleteProjectsProjectIdBranchesBranchIdRolesRoleNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdBranchesBranchIdRolesRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .roles(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdBranchesBranchIdRolesRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
              >['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdBranchesBranchIdRolesRoleNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPasswordQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0]
  >,
) {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/roles/{role_name}/reveal_password',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPasswordQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
    >['reveal_password']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPasswordQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .roles(toValue(params3))
        .reveal_password.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPassword<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
        >['reveal_password']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
        >['reveal_password']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
                >['reveal_password']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
                >['reveal_password']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPasswordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
      >['reveal_password']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPasswordQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .branches(toValue(params2))
          .roles(toValue(params3))
          .reveal_password.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdBranchesBranchIdRolesRoleNameResetPasswordMutationKey() {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/roles/{role_name}/reset_password',
    'POST',
  ] as const
}

export function getPostProjectsProjectIdBranchesBranchIdRolesRoleNameResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
        >['reset_password']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
          >['reset_password']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
        >['reset_password']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
        >['reset_password']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdBranchesBranchIdRolesRoleNameResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .branches(toValue(params2))
        .roles(toValue(params3))
        .reset_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdBranchesBranchIdRolesRoleNameResetPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
        >['reset_password']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
                >['reset_password']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
              >['reset_password']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
              >['reset_password']['post']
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
  const mutationDefaults =
    getPostProjectsProjectIdBranchesBranchIdRolesRoleNameResetPasswordMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdVpcEndpointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{project_id}/vpc_endpoints', toValue(params)] as const
}

export function getProjectsProjectIdVpcEndpointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['vpc_endpoints']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdVpcEndpointsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .vpc_endpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdVpcEndpoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdVpcEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['vpc_endpoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdVpcEndpointsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .vpc_endpoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdVpcEndpointsVpcEndpointIdMutationKey() {
  return ['projects', '/projects/{project_id}/vpc_endpoints/{vpc_endpoint_id}', 'POST'] as const
}

export function getPostProjectsProjectIdVpcEndpointsVpcEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['vpc_endpoints']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdVpcEndpointsVpcEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .vpc_endpoints(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdVpcEndpointsVpcEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['vpc_endpoints']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']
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
  const mutationDefaults = getPostProjectsProjectIdVpcEndpointsVpcEndpointIdMutationOptions<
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

export function getDeleteProjectsProjectIdVpcEndpointsVpcEndpointIdMutationKey() {
  return ['projects', '/projects/{project_id}/vpc_endpoints/{vpc_endpoint_id}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdVpcEndpointsVpcEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['vpc_endpoints']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdVpcEndpointsVpcEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .vpc_endpoints(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdVpcEndpointsVpcEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['vpc_endpoints']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdVpcEndpointsVpcEndpointIdMutationOptions<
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

export function getProjectsProjectIdEndpointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{project_id}/endpoints', toValue(params)] as const
}

export function getProjectsProjectIdEndpointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['endpoints']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdEndpointsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .endpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdEndpoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['endpoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdEndpointsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .endpoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdEndpointsMutationKey() {
  return ['projects', '/projects/{project_id}/endpoints', 'POST'] as const
}

export function getPostProjectsProjectIdEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['endpoints']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['endpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['endpoints']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['endpoints']['post']>[1]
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
  const mutationDefaults = getPostProjectsProjectIdEndpointsMutationOptions<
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

export function getProjectsProjectIdEndpointsEndpointIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['endpoints']>[0]>,
) {
  return [
    'projects',
    '/projects/{project_id}/endpoints/{endpoint_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdEndpointsEndpointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['endpoints']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdEndpointsEndpointIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .endpoints(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdEndpointsEndpointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['endpoints']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdEndpointsEndpointIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdEndpointsEndpointIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .endpoints(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdEndpointsEndpointIdMutationKey() {
  return ['projects', '/projects/{project_id}/endpoints/{endpoint_id}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdEndpointsEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['endpoints']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdEndpointsEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .endpoints(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['endpoints']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdEndpointsEndpointIdMutationOptions<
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

export function getPatchProjectsProjectIdEndpointsEndpointIdMutationKey() {
  return ['projects', '/projects/{project_id}/endpoints/{endpoint_id}', 'PATCH'] as const
}

export function getPatchProjectsProjectIdEndpointsEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['endpoints']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdEndpointsEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .endpoints(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['endpoints']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']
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
  const mutationDefaults = getPatchProjectsProjectIdEndpointsEndpointIdMutationOptions<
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

export function getPostProjectsProjectIdEndpointsEndpointIdStartMutationKey() {
  return ['projects', '/projects/{project_id}/endpoints/{endpoint_id}/start', 'POST'] as const
}

export function getPostProjectsProjectIdEndpointsEndpointIdStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['endpoints']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdEndpointsEndpointIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .endpoints(toValue(params2))
        .start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdEndpointsEndpointIdStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['endpoints']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']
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
  const mutationDefaults = getPostProjectsProjectIdEndpointsEndpointIdStartMutationOptions<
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

export function getPostProjectsProjectIdEndpointsEndpointIdSuspendMutationKey() {
  return ['projects', '/projects/{project_id}/endpoints/{endpoint_id}/suspend', 'POST'] as const
}

export function getPostProjectsProjectIdEndpointsEndpointIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['endpoints']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdEndpointsEndpointIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .endpoints(toValue(params2))
        .suspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdEndpointsEndpointIdSuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['endpoints']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']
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
  const mutationDefaults = getPostProjectsProjectIdEndpointsEndpointIdSuspendMutationOptions<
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

export function getPostProjectsProjectIdEndpointsEndpointIdRestartMutationKey() {
  return ['projects', '/projects/{project_id}/endpoints/{endpoint_id}/restart', 'POST'] as const
}

export function getPostProjectsProjectIdEndpointsEndpointIdRestartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['endpoints']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdEndpointsEndpointIdRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .endpoints(toValue(params2))
        .restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdEndpointsEndpointIdRestart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['endpoints']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']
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
  const mutationDefaults = getPostProjectsProjectIdEndpointsEndpointIdRestartMutationOptions<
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

export function getConsumptionHistoryAccountQueryKey(
  options: Parameters<typeof client.consumption_history.account.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumption_history', '/consumption_history/account', keyArgs] as const
}

export function getConsumptionHistoryAccountQueryOptions(
  options: Parameters<typeof client.consumption_history.account.get>[0],
) {
  return {
    queryKey: getConsumptionHistoryAccountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumption_history.account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConsumptionHistoryAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumption_history.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumption_history.account.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumption_history.account.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumption_history.account.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumptionHistoryAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.consumption_history.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConsumptionHistoryAccountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumption_history.account.get({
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

export function getConsumptionHistoryProjectsQueryKey(
  options: Parameters<typeof client.consumption_history.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumption_history', '/consumption_history/projects', keyArgs] as const
}

export function getConsumptionHistoryProjectsQueryOptions(
  options: Parameters<typeof client.consumption_history.projects.get>[0],
) {
  return {
    queryKey: getConsumptionHistoryProjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumption_history.projects.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConsumptionHistoryProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumption_history.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumption_history.projects.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumption_history.projects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumption_history.projects.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumptionHistoryProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.consumption_history.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConsumptionHistoryProjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumption_history.projects.get({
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

export function getOrganizationsOrgIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{org_id}', toValue(params)] as const
}

export function getOrganizationsOrgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrgIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrgIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrgIdApiKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{org_id}/api_keys', toValue(params)] as const
}

export function getOrganizationsOrgIdApiKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['api_keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrgIdApiKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .api_keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrgIdApiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrgIdApiKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['api_keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrgIdApiKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .api_keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganizationsOrgIdApiKeysMutationKey() {
  return ['organizations', '/organizations/{org_id}/api_keys', 'POST'] as const
}

export function getPostOrganizationsOrgIdApiKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['api_keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['api_keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrgIdApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .api_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrgIdApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['api_keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['api_keys']['post']>[1]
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
  const mutationDefaults = getPostOrganizationsOrgIdApiKeysMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteOrganizationsOrgIdApiKeysKeyIdMutationKey() {
  return ['organizations', '/organizations/{org_id}/api_keys/{key_id}', 'DELETE'] as const
}

export function getDeleteOrganizationsOrgIdApiKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['api_keys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrgIdApiKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .api_keys(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrgIdApiKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['api_keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']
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
  const mutationDefaults = getDeleteOrganizationsOrgIdApiKeysKeyIdMutationOptions<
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

export function getOrganizationsOrgIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{org_id}/members', toValue(params)] as const
}

export function getOrganizationsOrgIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrgIdMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrgIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrgIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrgIdMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrgIdMembersMemberIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
) {
  return [
    'organizations',
    '/organizations/{org_id}/members/{member_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganizationsOrgIdMembersMemberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrgIdMembersMemberIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .members(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrgIdMembersMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrgIdMembersMemberIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrgIdMembersMemberIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .members(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteOrganizationsOrgIdMembersMemberIdMutationKey() {
  return ['organizations', '/organizations/{org_id}/members/{member_id}', 'DELETE'] as const
}

export function getDeleteOrganizationsOrgIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrgIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrgIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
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
  const mutationDefaults = getDeleteOrganizationsOrgIdMembersMemberIdMutationOptions<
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

export function getPatchOrganizationsOrgIdMembersMemberIdMutationKey() {
  return ['organizations', '/organizations/{org_id}/members/{member_id}', 'PATCH'] as const
}

export function getPatchOrganizationsOrgIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['members']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationsOrgIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .members(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrganizationsOrgIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['patch']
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
  const mutationDefaults = getPatchOrganizationsOrgIdMembersMemberIdMutationOptions<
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

export function getOrganizationsOrgIdInvitationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{org_id}/invitations', toValue(params)] as const
}

export function getOrganizationsOrgIdInvitationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrgIdInvitationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrgIdInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrgIdInvitationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrgIdInvitationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .invitations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganizationsOrgIdInvitationsMutationKey() {
  return ['organizations', '/organizations/{org_id}/invitations', 'POST'] as const
}

export function getPostOrganizationsOrgIdInvitationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrgIdInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrgIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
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
  const mutationDefaults = getPostOrganizationsOrgIdInvitationsMutationOptions<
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

export function getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0]
  >,
) {
  return [
    'organizations',
    '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .vpc.region(toValue(params2))
        .vpc_endpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrgIdVpcRegionRegionIdVpcEndpoints<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['vpc']['region']
                >['vpc_endpoints']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['vpc']['region']
                >['vpc_endpoints']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .vpc.region(toValue(params2))
          .vpc_endpoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
    >[0]
  >,
) {
  return [
    'organizations',
    '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .vpc.region(toValue(params2))
        .vpc_endpoints(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.organizations>['vpc']['region']
                  >['vpc_endpoints']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.organizations>['vpc']['region']
                  >['vpc_endpoints']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .vpc.region(toValue(params2))
          .vpc_endpoints(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdMutationKey() {
  return [
    'organizations',
    '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
    'POST',
  ] as const
}

export function getPostOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .vpc.region(toValue(params2))
        .vpc_endpoints(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.organizations>['vpc']['region']
                  >['vpc_endpoints']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['vpc']['region']
                >['vpc_endpoints']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['vpc']['region']
                >['vpc_endpoints']
              >['post']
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
  const mutationDefaults =
    getPostOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdMutationKey() {
  return [
    'organizations',
    '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .vpc.region(toValue(params2))
        .vpc_endpoints(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.organizations>['vpc']['region']
                  >['vpc_endpoints']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['vpc']['region']
                >['vpc_endpoints']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['vpc']['region']
                >['vpc_endpoints']
              >['delete']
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
  const mutationDefaults =
    getDeleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRegionsQueryKey() {
  return ['regions', '/regions'] as const
}

export function getRegionsQueryOptions(options?: Parameters<typeof client.regions.get>[0]) {
  return {
    queryKey: getRegionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
          ReturnType<typeof getRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.regions.get({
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

export function getUsersMeQueryKey() {
  return ['users', '/users/me'] as const
}

export function getUsersMeQueryOptions(options?: Parameters<typeof client.users.me.get>[0]) {
  return {
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.get({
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

export function getUsersMeOrganizationsQueryKey() {
  return ['users', '/users/me/organizations'] as const
}

export function getUsersMeOrganizationsQueryOptions(
  options?: Parameters<typeof client.users.me.organizations.get>[0],
) {
  return {
    queryKey: getUsersMeOrganizationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMeOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.organizations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.users.me.organizations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersMeOrganizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeOrganizationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.organizations.get({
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

export function getPostUsersMeProjectsTransferMutationKey() {
  return ['users', '/users/me/projects/transfer', 'POST'] as const
}

export function getPostUsersMeProjectsTransferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.projects.transfer.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.projects.transfer.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.projects.transfer.post>[0]
      options?: Parameters<typeof client.users.me.projects.transfer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeProjectsTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.projects.transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeProjectsTransfer<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.projects.transfer.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.projects.transfer.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.me.projects.transfer.post>[0]
            options?: Parameters<typeof client.users.me.projects.transfer.post>[1]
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
  const mutationDefaults = getPostUsersMeProjectsTransferMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
