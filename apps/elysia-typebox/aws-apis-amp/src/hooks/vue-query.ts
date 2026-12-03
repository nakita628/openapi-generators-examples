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

export function getTagsKey() {
  return ['tags'] as const
}

export function getWorkspacesKey() {
  return ['workspaces'] as const
}

export function getWorkspacesWorkspaceIdAlertmanagerDefinitionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
) {
  return [
    'workspaces',
    '/workspaces/{workspaceId}/alertmanager/definition',
    toValue(params),
  ] as const
}

export function getWorkspacesWorkspaceIdAlertmanagerDefinitionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceIdAlertmanagerDefinitionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .alertmanager.definition.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceIdAlertmanagerDefinition<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceIdAlertmanagerDefinitionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceIdAlertmanagerDefinitionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .alertmanager.definition.get({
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

export function getPutWorkspacesWorkspaceIdAlertmanagerDefinitionMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/alertmanager/definition', 'PUT'] as const
}

export function getPutWorkspacesWorkspaceIdAlertmanagerDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspaceIdAlertmanagerDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .alertmanager.definition.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWorkspacesWorkspaceIdAlertmanagerDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']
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
  const mutationDefaults = getPutWorkspacesWorkspaceIdAlertmanagerDefinitionMutationOptions<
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

export function getPostWorkspacesWorkspaceIdAlertmanagerDefinitionMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/alertmanager/definition', 'POST'] as const
}

export function getPostWorkspacesWorkspaceIdAlertmanagerDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceIdAlertmanagerDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .alertmanager.definition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceIdAlertmanagerDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']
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
  const mutationDefaults = getPostWorkspacesWorkspaceIdAlertmanagerDefinitionMutationOptions<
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

export function getDeleteWorkspacesWorkspaceIdAlertmanagerDefinitionMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/alertmanager/definition', 'DELETE'] as const
}

export function getDeleteWorkspacesWorkspaceIdAlertmanagerDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspacesWorkspaceIdAlertmanagerDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .alertmanager.definition.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWorkspacesWorkspaceIdAlertmanagerDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']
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
  const mutationDefaults = getDeleteWorkspacesWorkspaceIdAlertmanagerDefinitionMutationOptions<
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

export function getWorkspacesWorkspaceIdLoggingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
) {
  return ['workspaces', '/workspaces/{workspaceId}/logging', toValue(params)] as const
}

export function getWorkspacesWorkspaceIdLoggingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['logging']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceIdLoggingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .logging.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceIdLogging<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceIdLoggingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['logging']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceIdLoggingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .logging.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWorkspacesWorkspaceIdLoggingMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/logging', 'PUT'] as const
}

export function getPutWorkspacesWorkspaceIdLoggingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['logging']['put']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['logging']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspaceIdLoggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(toValue(params)).logging.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWorkspacesWorkspaceIdLogging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workspaces>['logging']['put']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['logging']['put']>[1]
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
  const mutationDefaults = getPutWorkspacesWorkspaceIdLoggingMutationOptions<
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

export function getPostWorkspacesWorkspaceIdLoggingMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/logging', 'POST'] as const
}

export function getPostWorkspacesWorkspaceIdLoggingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['logging']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['logging']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceIdLoggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(toValue(params)).logging.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceIdLogging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workspaces>['logging']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['logging']['post']>[1]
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
  const mutationDefaults = getPostWorkspacesWorkspaceIdLoggingMutationOptions<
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

export function getDeleteWorkspacesWorkspaceIdLoggingMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/logging', 'DELETE'] as const
}

export function getDeleteWorkspacesWorkspaceIdLoggingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workspaces>['logging']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['logging']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspacesWorkspaceIdLoggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(toValue(params)).logging.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWorkspacesWorkspaceIdLogging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.workspaces>['logging']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['logging']['delete']>[1]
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
  const mutationDefaults = getDeleteWorkspacesWorkspaceIdLoggingMutationOptions<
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

export function getWorkspacesWorkspaceIdRulegroupsnamespacesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspaces',
    '/workspaces/{workspaceId}/rulegroupsnamespaces',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWorkspacesWorkspaceIdRulegroupsnamespacesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceIdRulegroupsnamespacesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .rulegroupsnamespaces.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceIdRulegroupsnamespaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceIdRulegroupsnamespacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWorkspacesWorkspaceIdRulegroupsnamespacesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .rulegroupsnamespaces.get({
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

export function getPostWorkspacesWorkspaceIdRulegroupsnamespacesMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/rulegroupsnamespaces', 'POST'] as const
}

export function getPostWorkspacesWorkspaceIdRulegroupsnamespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceIdRulegroupsnamespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .rulegroupsnamespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceIdRulegroupsnamespaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']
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
  const mutationDefaults = getPostWorkspacesWorkspaceIdRulegroupsnamespacesMutationOptions<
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

export function getWorkspacesQueryKey(options?: Parameters<typeof client.workspaces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces', keyArgs] as const
}

export function getWorkspacesQueryOptions(options?: Parameters<typeof client.workspaces.get>[0]) {
  return {
    queryKey: getWorkspacesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspaces<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
          ReturnType<typeof getWorkspacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWorkspacesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.workspaces.get({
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

export function getPostWorkspacesMutationKey() {
  return ['workspaces', '/workspaces', 'POST'] as const
}

export function getPostWorkspacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workspaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workspaces.post>[0]
      options?: Parameters<typeof client.workspaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.workspaces.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.workspaces.post>[0]
            options?: Parameters<typeof client.workspaces.post>[1]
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
  const mutationDefaults = getPostWorkspacesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceIdRulegroupsnamespacesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>[0]
  >,
) {
  return [
    'workspaces',
    '/workspaces/{workspaceId}/rulegroupsnamespaces/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getWorkspacesWorkspaceIdRulegroupsnamespacesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWorkspacesWorkspaceIdRulegroupsnamespacesNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .rulegroupsnamespaces(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceIdRulegroupsnamespacesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceIdRulegroupsnamespacesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWorkspacesWorkspaceIdRulegroupsnamespacesNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .rulegroupsnamespaces(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWorkspacesWorkspaceIdRulegroupsnamespacesNameMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/rulegroupsnamespaces/{name}', 'PUT'] as const
}

export function getPutWorkspacesWorkspaceIdRulegroupsnamespacesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspaceIdRulegroupsnamespacesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .rulegroupsnamespaces(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWorkspacesWorkspaceIdRulegroupsnamespacesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']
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
  const mutationDefaults = getPutWorkspacesWorkspaceIdRulegroupsnamespacesNameMutationOptions<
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

export function getDeleteWorkspacesWorkspaceIdRulegroupsnamespacesNameMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/rulegroupsnamespaces/{name}', 'DELETE'] as const
}

export function getDeleteWorkspacesWorkspaceIdRulegroupsnamespacesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspacesWorkspaceIdRulegroupsnamespacesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .rulegroupsnamespaces(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWorkspacesWorkspaceIdRulegroupsnamespacesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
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
  const mutationDefaults = getDeleteWorkspacesWorkspaceIdRulegroupsnamespacesNameMutationOptions<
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

export function getWorkspacesWorkspaceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
) {
  return ['workspaces', '/workspaces/{workspaceId}', toValue(params)] as const
}

export function getWorkspacesWorkspaceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteWorkspacesWorkspaceIdMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}', 'DELETE'] as const
}

export function getDeleteWorkspacesWorkspaceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workspaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspacesWorkspaceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.workspaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['delete']>[1]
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
  const mutationDefaults = getDeleteWorkspacesWorkspaceIdMutationOptions<TError, TOnMutateResult>(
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

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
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
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWorkspacesWorkspaceIdAliasMutationKey() {
  return ['workspaces', '/workspaces/{workspaceId}/alias', 'POST'] as const
}

export function getPostWorkspacesWorkspaceIdAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['alias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['alias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['alias']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['alias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceIdAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(toValue(params)).alias.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceIdAlias<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['alias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['alias']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workspaces>['alias']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['alias']['post']>[1]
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
  const mutationDefaults = getPostWorkspacesWorkspaceIdAliasMutationOptions<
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
