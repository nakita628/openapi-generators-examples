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

export function getGreengrassKey() {
  return ['greengrass'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getGreengrassGroupsGroupIdRoleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
) {
  return ['greengrass', '/greengrass/groups/{GroupId}/role', toValue(params)] as const
}

export function getGreengrassGroupsGroupIdRoleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassGroupsGroupIdRoleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .role.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassGroupsGroupIdRole<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassGroupsGroupIdRoleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassGroupsGroupIdRoleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass
          .groups(toValue(params))
          .role.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGreengrassGroupsGroupIdRoleMutationKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}/role', 'PUT'] as const
}

export function getPutGreengrassGroupsGroupIdRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.groups>['role']['put']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassGroupsGroupIdRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .role.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassGroupsGroupIdRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.greengrass.groups>['role']['put']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['put']>[1]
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
  const mutationDefaults = getPutGreengrassGroupsGroupIdRoleMutationOptions<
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

export function getDeleteGreengrassGroupsGroupIdRoleMutationKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}/role', 'DELETE'] as const
}

export function getDeleteGreengrassGroupsGroupIdRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassGroupsGroupIdRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .role.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassGroupsGroupIdRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['delete']>[1]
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
  const mutationDefaults = getDeleteGreengrassGroupsGroupIdRoleMutationOptions<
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

export function getGreengrassServiceroleQueryKey() {
  return ['greengrass', '/greengrass/servicerole'] as const
}

export function getGreengrassServiceroleQueryOptions(
  options?: Parameters<typeof client.greengrass.servicerole.get>[0],
) {
  return {
    queryKey: getGreengrassServiceroleQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.servicerole.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassServicerole<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassServiceroleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.servicerole.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassServiceroleQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.servicerole.get({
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

export function getPutGreengrassServiceroleMutationKey() {
  return ['greengrass', '/greengrass/servicerole', 'PUT'] as const
}

export function getPutGreengrassServiceroleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.greengrass.servicerole.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.servicerole.put>[0]
      options?: Parameters<typeof client.greengrass.servicerole.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassServiceroleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.servicerole.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.servicerole.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.servicerole.put>[0]
            options?: Parameters<typeof client.greengrass.servicerole.put>[1]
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
  const mutationDefaults = getPutGreengrassServiceroleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGreengrassServiceroleMutationKey() {
  return ['greengrass', '/greengrass/servicerole', 'DELETE'] as const
}

export function getDeleteGreengrassServiceroleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.greengrass.servicerole.delete>[0]
      options?: Parameters<typeof client.greengrass.servicerole.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassServiceroleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.servicerole.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.greengrass.servicerole.delete>[0]
            options?: Parameters<typeof client.greengrass.servicerole.delete>[1]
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
  const mutationDefaults = getDeleteGreengrassServiceroleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGreengrassDefinitionConnectorsQueryKey(
  options?: Parameters<typeof client.greengrass.definition.connectors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/connectors', keyArgs] as const
}

export function getGreengrassDefinitionConnectorsQueryOptions(
  options?: Parameters<typeof client.greengrass.definition.connectors.get>[0],
) {
  return {
    queryKey: getGreengrassDefinitionConnectorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition.connectors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionConnectors<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionConnectorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassDefinitionConnectorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition.connectors.get({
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

export function getPostGreengrassDefinitionConnectorsMutationKey() {
  return ['greengrass', '/greengrass/definition/connectors', 'POST'] as const
}

export function getPostGreengrassDefinitionConnectorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.connectors.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.connectors.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.definition.connectors.post>[0]
      options?: Parameters<typeof client.greengrass.definition.connectors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassDefinitionConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition.connectors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionConnectors<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.connectors.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.connectors.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.definition.connectors.post>[0]
            options?: Parameters<typeof client.greengrass.definition.connectors.post>[1]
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
  const mutationDefaults = getPostGreengrassDefinitionConnectorsMutationOptions<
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

export function getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .connectors(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionConnectorsConnectorDefinitionIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .connectors(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsMutationKey() {
  return [
    'greengrass',
    '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions',
    'POST',
  ] as const
}

export function getPostGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .connectors(toValue(params))
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionConnectorsConnectorDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']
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
    getPostGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsMutationOptions<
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

export function getGreengrassDefinitionCoresQueryKey(
  options?: Parameters<typeof client.greengrass.definition.cores.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/cores', keyArgs] as const
}

export function getGreengrassDefinitionCoresQueryOptions(
  options?: Parameters<typeof client.greengrass.definition.cores.get>[0],
) {
  return {
    queryKey: getGreengrassDefinitionCoresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition.cores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionCores<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionCoresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.cores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassDefinitionCoresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition.cores.get({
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

export function getPostGreengrassDefinitionCoresMutationKey() {
  return ['greengrass', '/greengrass/definition/cores', 'POST'] as const
}

export function getPostGreengrassDefinitionCoresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.cores.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.cores.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.definition.cores.post>[0]
      options?: Parameters<typeof client.greengrass.definition.cores.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassDefinitionCoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition.cores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionCores<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.cores.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.cores.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.definition.cores.post>[0]
            options?: Parameters<typeof client.greengrass.definition.cores.post>[1]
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
  const mutationDefaults = getPostGreengrassDefinitionCoresMutationOptions<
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

export function getGreengrassDefinitionCoresCoreDefinitionIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/cores/{CoreDefinitionId}/versions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionCoresCoreDefinitionIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionCoresCoreDefinitionIdVersionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .cores(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionCoresCoreDefinitionIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionCoresCoreDefinitionIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.cores>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionCoresCoreDefinitionIdVersionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .cores(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGreengrassDefinitionCoresCoreDefinitionIdVersionsMutationKey() {
  return ['greengrass', '/greengrass/definition/cores/{CoreDefinitionId}/versions', 'POST'] as const
}

export function getPostGreengrassDefinitionCoresCoreDefinitionIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.definition.cores>['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassDefinitionCoresCoreDefinitionIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .cores(toValue(params))
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionCoresCoreDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.greengrass.definition.cores>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.cores>['versions']['post']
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
  const mutationDefaults = getPostGreengrassDefinitionCoresCoreDefinitionIdVersionsMutationOptions<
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

export function getGreengrassGroupsGroupIdDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/deployments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGreengrassGroupsGroupIdDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassGroupsGroupIdDeploymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassGroupsGroupIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassGroupsGroupIdDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassGroupsGroupIdDeploymentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass
          .groups(toValue(params))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGreengrassGroupsGroupIdDeploymentsMutationKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}/deployments', 'POST'] as const
}

export function getPostGreengrassGroupsGroupIdDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassGroupsGroupIdDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassGroupsGroupIdDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.groups>['deployments']['post']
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
  const mutationDefaults = getPostGreengrassGroupsGroupIdDeploymentsMutationOptions<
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

export function getGreengrassDefinitionDevicesQueryKey(
  options?: Parameters<typeof client.greengrass.definition.devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/devices', keyArgs] as const
}

export function getGreengrassDefinitionDevicesQueryOptions(
  options?: Parameters<typeof client.greengrass.definition.devices.get>[0],
) {
  return {
    queryKey: getGreengrassDefinitionDevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionDevices<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassDefinitionDevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition.devices.get({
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

export function getPostGreengrassDefinitionDevicesMutationKey() {
  return ['greengrass', '/greengrass/definition/devices', 'POST'] as const
}

export function getPostGreengrassDefinitionDevicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.devices.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.devices.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.definition.devices.post>[0]
      options?: Parameters<typeof client.greengrass.definition.devices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassDefinitionDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition.devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionDevices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.devices.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.devices.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.definition.devices.post>[0]
            options?: Parameters<typeof client.greengrass.definition.devices.post>[1]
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
  const mutationDefaults = getPostGreengrassDefinitionDevicesMutationOptions<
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

export function getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.devices>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/devices/{DeviceDefinitionId}/versions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.devices>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .devices(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionDevicesDeviceDefinitionIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.devices>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .devices(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGreengrassDefinitionDevicesDeviceDefinitionIdVersionsMutationKey() {
  return [
    'greengrass',
    '/greengrass/definition/devices/{DeviceDefinitionId}/versions',
    'POST',
  ] as const
}

export function getPostGreengrassDefinitionDevicesDeviceDefinitionIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.greengrass.definition.devices>['versions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.definition.devices>['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassDefinitionDevicesDeviceDefinitionIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .devices(toValue(params))
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionDevicesDeviceDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.devices>['versions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.greengrass.definition.devices>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.devices>['versions']['post']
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
    getPostGreengrassDefinitionDevicesDeviceDefinitionIdVersionsMutationOptions<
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

export function getGreengrassDefinitionFunctionsQueryKey(
  options?: Parameters<typeof client.greengrass.definition.functions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/functions', keyArgs] as const
}

export function getGreengrassDefinitionFunctionsQueryOptions(
  options?: Parameters<typeof client.greengrass.definition.functions.get>[0],
) {
  return {
    queryKey: getGreengrassDefinitionFunctionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionFunctions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionFunctionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassDefinitionFunctionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition.functions.get({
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

export function getPostGreengrassDefinitionFunctionsMutationKey() {
  return ['greengrass', '/greengrass/definition/functions', 'POST'] as const
}

export function getPostGreengrassDefinitionFunctionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.functions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.functions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.definition.functions.post>[0]
      options?: Parameters<typeof client.greengrass.definition.functions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassDefinitionFunctionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition.functions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionFunctions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.functions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.functions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.definition.functions.post>[0]
            options?: Parameters<typeof client.greengrass.definition.functions.post>[1]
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
  const mutationDefaults = getPostGreengrassDefinitionFunctionsMutationOptions<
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

export function getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.functions>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/functions/{FunctionDefinitionId}/versions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.functions>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .functions(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionFunctionsFunctionDefinitionIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.functions>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.functions>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.functions>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .functions(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsMutationKey() {
  return [
    'greengrass',
    '/greengrass/definition/functions/{FunctionDefinitionId}/versions',
    'POST',
  ] as const
}

export function getPostGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.greengrass.definition.functions>['versions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.definition.functions>['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .functions(toValue(params))
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionFunctionsFunctionDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.functions>['versions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.greengrass.definition.functions>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.functions>['versions']['post']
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
    getPostGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsMutationOptions<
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

export function getGreengrassGroupsQueryKey(
  options?: Parameters<typeof client.greengrass.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/groups', keyArgs] as const
}

export function getGreengrassGroupsQueryOptions(
  options?: Parameters<typeof client.greengrass.groups.get>[0],
) {
  return {
    queryKey: getGreengrassGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.groups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.groups.get({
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

export function getPostGreengrassGroupsMutationKey() {
  return ['greengrass', '/greengrass/groups', 'POST'] as const
}

export function getPostGreengrassGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.greengrass.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.groups.post>[0]
      options?: Parameters<typeof client.greengrass.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.groups.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.groups.post>[0]
            options?: Parameters<typeof client.greengrass.groups.post>[1]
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
  const mutationDefaults = getPostGreengrassGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGreengrassGroupsGroupIdCertificateauthoritiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
) {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/certificateauthorities',
    toValue(params),
  ] as const
}

export function getGreengrassGroupsGroupIdCertificateauthoritiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getGreengrassGroupsGroupIdCertificateauthoritiesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .certificateauthorities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassGroupsGroupIdCertificateauthorities<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassGroupsGroupIdCertificateauthoritiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassGroupsGroupIdCertificateauthoritiesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass
          .groups(toValue(params))
          .certificateauthorities.get({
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

export function getPostGreengrassGroupsGroupIdCertificateauthoritiesMutationKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}/certificateauthorities', 'POST'] as const
}

export function getPostGreengrassGroupsGroupIdCertificateauthoritiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassGroupsGroupIdCertificateauthoritiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .certificateauthorities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassGroupsGroupIdCertificateauthorities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']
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
  const mutationDefaults = getPostGreengrassGroupsGroupIdCertificateauthoritiesMutationOptions<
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

export function getGreengrassGroupsGroupIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/groups/{GroupId}/versions', toValue(params), keyArgs] as const
}

export function getGreengrassGroupsGroupIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassGroupsGroupIdVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassGroupsGroupIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassGroupsGroupIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassGroupsGroupIdVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass
          .groups(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGreengrassGroupsGroupIdVersionsMutationKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}/versions', 'POST'] as const
}

export function getPostGreengrassGroupsGroupIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassGroupsGroupIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassGroupsGroupIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['post']>[1]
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
  const mutationDefaults = getPostGreengrassGroupsGroupIdVersionsMutationOptions<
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

export function getGreengrassDefinitionLoggersQueryKey(
  options?: Parameters<typeof client.greengrass.definition.loggers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/loggers', keyArgs] as const
}

export function getGreengrassDefinitionLoggersQueryOptions(
  options?: Parameters<typeof client.greengrass.definition.loggers.get>[0],
) {
  return {
    queryKey: getGreengrassDefinitionLoggersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition.loggers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionLoggers<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionLoggersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.loggers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassDefinitionLoggersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition.loggers.get({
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

export function getPostGreengrassDefinitionLoggersMutationKey() {
  return ['greengrass', '/greengrass/definition/loggers', 'POST'] as const
}

export function getPostGreengrassDefinitionLoggersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.loggers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.loggers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.definition.loggers.post>[0]
      options?: Parameters<typeof client.greengrass.definition.loggers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassDefinitionLoggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition.loggers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionLoggers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.loggers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.loggers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.definition.loggers.post>[0]
            options?: Parameters<typeof client.greengrass.definition.loggers.post>[1]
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
  const mutationDefaults = getPostGreengrassDefinitionLoggersMutationOptions<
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

export function getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/loggers/{LoggerDefinitionId}/versions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .loggers(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionLoggersLoggerDefinitionIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .loggers(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGreengrassDefinitionLoggersLoggerDefinitionIdVersionsMutationKey() {
  return [
    'greengrass',
    '/greengrass/definition/loggers/{LoggerDefinitionId}/versions',
    'POST',
  ] as const
}

export function getPostGreengrassDefinitionLoggersLoggerDefinitionIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassDefinitionLoggersLoggerDefinitionIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .loggers(toValue(params))
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionLoggersLoggerDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']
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
    getPostGreengrassDefinitionLoggersLoggerDefinitionIdVersionsMutationOptions<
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

export function getGreengrassDefinitionResourcesQueryKey(
  options?: Parameters<typeof client.greengrass.definition.resources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/resources', keyArgs] as const
}

export function getGreengrassDefinitionResourcesQueryOptions(
  options?: Parameters<typeof client.greengrass.definition.resources.get>[0],
) {
  return {
    queryKey: getGreengrassDefinitionResourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionResources<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionResourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassDefinitionResourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition.resources.get({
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

export function getPostGreengrassDefinitionResourcesMutationKey() {
  return ['greengrass', '/greengrass/definition/resources', 'POST'] as const
}

export function getPostGreengrassDefinitionResourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.resources.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.resources.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.definition.resources.post>[0]
      options?: Parameters<typeof client.greengrass.definition.resources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassDefinitionResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition.resources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionResources<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.resources.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.resources.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.definition.resources.post>[0]
            options?: Parameters<typeof client.greengrass.definition.resources.post>[1]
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
  const mutationDefaults = getPostGreengrassDefinitionResourcesMutationOptions<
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

export function getGreengrassDefinitionResourcesResourceDefinitionIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.resources>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/resources/{ResourceDefinitionId}/versions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionResourcesResourceDefinitionIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.resources>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionResourcesResourceDefinitionIdVersionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .resources(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionResourcesResourceDefinitionIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.resources>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.resources>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionResourcesResourceDefinitionIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.resources>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionResourcesResourceDefinitionIdVersionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .resources(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGreengrassDefinitionResourcesResourceDefinitionIdVersionsMutationKey() {
  return [
    'greengrass',
    '/greengrass/definition/resources/{ResourceDefinitionId}/versions',
    'POST',
  ] as const
}

export function getPostGreengrassDefinitionResourcesResourceDefinitionIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.greengrass.definition.resources>['versions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.definition.resources>['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassDefinitionResourcesResourceDefinitionIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .resources(toValue(params))
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionResourcesResourceDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.resources>['versions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.greengrass.definition.resources>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.resources>['versions']['post']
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
    getPostGreengrassDefinitionResourcesResourceDefinitionIdVersionsMutationOptions<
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

export function getPostGreengrassUpdatesMutationKey() {
  return ['greengrass', '/greengrass/updates', 'POST'] as const
}

export function getPostGreengrassUpdatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.updates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.greengrass.updates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.updates.post>[0]
      options?: Parameters<typeof client.greengrass.updates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassUpdatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.updates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.updates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.updates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.updates.post>[0]
            options?: Parameters<typeof client.greengrass.updates.post>[1]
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
  const mutationDefaults = getPostGreengrassUpdatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGreengrassDefinitionSubscriptionsQueryKey(
  options?: Parameters<typeof client.greengrass.definition.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/subscriptions', keyArgs] as const
}

export function getGreengrassDefinitionSubscriptionsQueryOptions(
  options?: Parameters<typeof client.greengrass.definition.subscriptions.get>[0],
) {
  return {
    queryKey: getGreengrassDefinitionSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassDefinitionSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition.subscriptions.get({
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

export function getPostGreengrassDefinitionSubscriptionsMutationKey() {
  return ['greengrass', '/greengrass/definition/subscriptions', 'POST'] as const
}

export function getPostGreengrassDefinitionSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.definition.subscriptions.post>[0]
      options?: Parameters<typeof client.greengrass.definition.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassDefinitionSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.definition.subscriptions.post>[0]
            options?: Parameters<typeof client.greengrass.definition.subscriptions.post>[1]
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
  const mutationDefaults = getPostGreengrassDefinitionSubscriptionsMutationOptions<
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

export function getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .subscriptions(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .subscriptions(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsMutationKey() {
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions',
    'POST',
  ] as const
}

export function getPostGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .subscriptions(toValue(params))
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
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
    getPostGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsMutationOptions<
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

export function getGreengrassDefinitionConnectorsConnectorDefinitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>,
) {
  return [
    'greengrass',
    '/greengrass/definition/connectors/{ConnectorDefinitionId}',
    toValue(params),
  ] as const
}

export function getGreengrassDefinitionConnectorsConnectorDefinitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionConnectorsConnectorDefinitionIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .connectors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionConnectorsConnectorDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionConnectorsConnectorDefinitionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionConnectorsConnectorDefinitionIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .connectors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGreengrassDefinitionConnectorsConnectorDefinitionIdMutationKey() {
  return ['greengrass', '/greengrass/definition/connectors/{ConnectorDefinitionId}', 'PUT'] as const
}

export function getPutGreengrassDefinitionConnectorsConnectorDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['put']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassDefinitionConnectorsConnectorDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .connectors(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassDefinitionConnectorsConnectorDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.connectors>['put']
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
  const mutationDefaults = getPutGreengrassDefinitionConnectorsConnectorDefinitionIdMutationOptions<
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

export function getDeleteGreengrassDefinitionConnectorsConnectorDefinitionIdMutationKey() {
  return [
    'greengrass',
    '/greengrass/definition/connectors/{ConnectorDefinitionId}',
    'DELETE',
  ] as const
}

export function getDeleteGreengrassDefinitionConnectorsConnectorDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassDefinitionConnectorsConnectorDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .connectors(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassDefinitionConnectorsConnectorDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.greengrass.definition.connectors>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.connectors>['delete']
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
    getDeleteGreengrassDefinitionConnectorsConnectorDefinitionIdMutationOptions<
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

export function getGreengrassDefinitionCoresCoreDefinitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>,
) {
  return ['greengrass', '/greengrass/definition/cores/{CoreDefinitionId}', toValue(params)] as const
}

export function getGreengrassDefinitionCoresCoreDefinitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassDefinitionCoresCoreDefinitionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .cores(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionCoresCoreDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionCoresCoreDefinitionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassDefinitionCoresCoreDefinitionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .cores(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGreengrassDefinitionCoresCoreDefinitionIdMutationKey() {
  return ['greengrass', '/greengrass/definition/cores/{CoreDefinitionId}', 'PUT'] as const
}

export function getPutGreengrassDefinitionCoresCoreDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.definition.cores>['put']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassDefinitionCoresCoreDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .cores(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassDefinitionCoresCoreDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.greengrass.definition.cores>['put']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['put']>[1]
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
  const mutationDefaults = getPutGreengrassDefinitionCoresCoreDefinitionIdMutationOptions<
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

export function getDeleteGreengrassDefinitionCoresCoreDefinitionIdMutationKey() {
  return ['greengrass', '/greengrass/definition/cores/{CoreDefinitionId}', 'DELETE'] as const
}

export function getDeleteGreengrassDefinitionCoresCoreDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassDefinitionCoresCoreDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .cores(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassDefinitionCoresCoreDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['delete']>[1]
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
  const mutationDefaults = getDeleteGreengrassDefinitionCoresCoreDefinitionIdMutationOptions<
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

export function getGreengrassDefinitionDevicesDeviceDefinitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>,
) {
  return [
    'greengrass',
    '/greengrass/definition/devices/{DeviceDefinitionId}',
    toValue(params),
  ] as const
}

export function getGreengrassDefinitionDevicesDeviceDefinitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassDefinitionDevicesDeviceDefinitionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .devices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionDevicesDeviceDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionDevicesDeviceDefinitionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassDefinitionDevicesDeviceDefinitionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .devices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGreengrassDefinitionDevicesDeviceDefinitionIdMutationKey() {
  return ['greengrass', '/greengrass/definition/devices/{DeviceDefinitionId}', 'PUT'] as const
}

export function getPutGreengrassDefinitionDevicesDeviceDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.definition.devices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassDefinitionDevicesDeviceDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .devices(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassDefinitionDevicesDeviceDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.greengrass.definition.devices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['put']>[1]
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
  const mutationDefaults = getPutGreengrassDefinitionDevicesDeviceDefinitionIdMutationOptions<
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

export function getDeleteGreengrassDefinitionDevicesDeviceDefinitionIdMutationKey() {
  return ['greengrass', '/greengrass/definition/devices/{DeviceDefinitionId}', 'DELETE'] as const
}

export function getDeleteGreengrassDefinitionDevicesDeviceDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassDefinitionDevicesDeviceDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .devices(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassDefinitionDevicesDeviceDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.devices>['delete']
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
  const mutationDefaults = getDeleteGreengrassDefinitionDevicesDeviceDefinitionIdMutationOptions<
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

export function getGreengrassDefinitionFunctionsFunctionDefinitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>,
) {
  return [
    'greengrass',
    '/greengrass/definition/functions/{FunctionDefinitionId}',
    toValue(params),
  ] as const
}

export function getGreengrassDefinitionFunctionsFunctionDefinitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassDefinitionFunctionsFunctionDefinitionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .functions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionFunctionsFunctionDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionFunctionsFunctionDefinitionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionFunctionsFunctionDefinitionIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .functions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGreengrassDefinitionFunctionsFunctionDefinitionIdMutationKey() {
  return ['greengrass', '/greengrass/definition/functions/{FunctionDefinitionId}', 'PUT'] as const
}

export function getPutGreengrassDefinitionFunctionsFunctionDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.definition.functions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassDefinitionFunctionsFunctionDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .functions(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassDefinitionFunctionsFunctionDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.greengrass.definition.functions>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.functions>['put']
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
  const mutationDefaults = getPutGreengrassDefinitionFunctionsFunctionDefinitionIdMutationOptions<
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

export function getDeleteGreengrassDefinitionFunctionsFunctionDefinitionIdMutationKey() {
  return [
    'greengrass',
    '/greengrass/definition/functions/{FunctionDefinitionId}',
    'DELETE',
  ] as const
}

export function getDeleteGreengrassDefinitionFunctionsFunctionDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassDefinitionFunctionsFunctionDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .functions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassDefinitionFunctionsFunctionDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.functions>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.greengrass.definition.functions>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.functions>['delete']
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
    getDeleteGreengrassDefinitionFunctionsFunctionDefinitionIdMutationOptions<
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

export function getGreengrassGroupsGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
) {
  return ['greengrass', '/greengrass/groups/{GroupId}', toValue(params)] as const
}

export function getGreengrassGroupsGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassGroupsGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassGroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassGroupsGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGreengrassGroupsGroupIdMutationKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}', 'PUT'] as const
}

export function getPutGreengrassGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.groups(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.greengrass.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.groups>['put']>[1]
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
  const mutationDefaults = getPutGreengrassGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteGreengrassGroupsGroupIdMutationKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}', 'DELETE'] as const
}

export function getDeleteGreengrassGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.groups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.greengrass.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.groups>['delete']>[1]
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
  const mutationDefaults = getDeleteGreengrassGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getGreengrassDefinitionLoggersLoggerDefinitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>,
) {
  return [
    'greengrass',
    '/greengrass/definition/loggers/{LoggerDefinitionId}',
    toValue(params),
  ] as const
}

export function getGreengrassDefinitionLoggersLoggerDefinitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassDefinitionLoggersLoggerDefinitionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .loggers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionLoggersLoggerDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionLoggersLoggerDefinitionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassDefinitionLoggersLoggerDefinitionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .loggers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGreengrassDefinitionLoggersLoggerDefinitionIdMutationKey() {
  return ['greengrass', '/greengrass/definition/loggers/{LoggerDefinitionId}', 'PUT'] as const
}

export function getPutGreengrassDefinitionLoggersLoggerDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassDefinitionLoggersLoggerDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .loggers(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassDefinitionLoggersLoggerDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['put']>[1]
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
  const mutationDefaults = getPutGreengrassDefinitionLoggersLoggerDefinitionIdMutationOptions<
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

export function getDeleteGreengrassDefinitionLoggersLoggerDefinitionIdMutationKey() {
  return ['greengrass', '/greengrass/definition/loggers/{LoggerDefinitionId}', 'DELETE'] as const
}

export function getDeleteGreengrassDefinitionLoggersLoggerDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassDefinitionLoggersLoggerDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .loggers(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassDefinitionLoggersLoggerDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.loggers>['delete']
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
  const mutationDefaults = getDeleteGreengrassDefinitionLoggersLoggerDefinitionIdMutationOptions<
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

export function getGreengrassDefinitionResourcesResourceDefinitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>,
) {
  return [
    'greengrass',
    '/greengrass/definition/resources/{ResourceDefinitionId}',
    toValue(params),
  ] as const
}

export function getGreengrassDefinitionResourcesResourceDefinitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassDefinitionResourcesResourceDefinitionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .resources(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionResourcesResourceDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionResourcesResourceDefinitionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionResourcesResourceDefinitionIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .resources(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGreengrassDefinitionResourcesResourceDefinitionIdMutationKey() {
  return ['greengrass', '/greengrass/definition/resources/{ResourceDefinitionId}', 'PUT'] as const
}

export function getPutGreengrassDefinitionResourcesResourceDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.definition.resources>['put']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassDefinitionResourcesResourceDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .resources(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassDefinitionResourcesResourceDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.greengrass.definition.resources>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.resources>['put']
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
  const mutationDefaults = getPutGreengrassDefinitionResourcesResourceDefinitionIdMutationOptions<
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

export function getDeleteGreengrassDefinitionResourcesResourceDefinitionIdMutationKey() {
  return [
    'greengrass',
    '/greengrass/definition/resources/{ResourceDefinitionId}',
    'DELETE',
  ] as const
}

export function getDeleteGreengrassDefinitionResourcesResourceDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassDefinitionResourcesResourceDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .resources(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassDefinitionResourcesResourceDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.resources>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.greengrass.definition.resources>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.resources>['delete']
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
    getDeleteGreengrassDefinitionResourcesResourceDefinitionIdMutationOptions<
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

export function getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>,
) {
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}',
    toValue(params),
  ] as const
}

export function getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionSubscriptionsSubscriptionDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdMutationKey() {
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}',
    'PUT',
  ] as const
}

export function getPutGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .subscriptions(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassDefinitionSubscriptionsSubscriptionDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.greengrass.definition.subscriptions>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.subscriptions>['put']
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
    getPutGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdMutationOptions<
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

export function getDeleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdMutationKey() {
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}',
    'DELETE',
  ] as const
}

export function getDeleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.definition.subscriptions>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.definition
        .subscriptions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.greengrass.definition.subscriptions>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.subscriptions>['delete']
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
    getDeleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdMutationOptions<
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

export function getGreengrassBulkDeploymentsBulkDeploymentIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.bulk.deployments>[0]>,
) {
  return [
    'greengrass',
    '/greengrass/bulk/deployments/{BulkDeploymentId}/status',
    toValue(params),
  ] as const
}

export function getGreengrassBulkDeploymentsBulkDeploymentIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.bulk.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassBulkDeploymentsBulkDeploymentIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.bulk
        .deployments(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassBulkDeploymentsBulkDeploymentIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.bulk.deployments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassBulkDeploymentsBulkDeploymentIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassBulkDeploymentsBulkDeploymentIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.bulk
          .deployments(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassThingsThingNameConnectivityInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>,
) {
  return ['greengrass', '/greengrass/things/{ThingName}/connectivityInfo', toValue(params)] as const
}

export function getGreengrassThingsThingNameConnectivityInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassThingsThingNameConnectivityInfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass
        .things(toValue(params))
        .connectivityInfo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassThingsThingNameConnectivityInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassThingsThingNameConnectivityInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassThingsThingNameConnectivityInfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass
          .things(toValue(params))
          .connectivityInfo.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGreengrassThingsThingNameConnectivityInfoMutationKey() {
  return ['greengrass', '/greengrass/things/{ThingName}/connectivityInfo', 'PUT'] as const
}

export function getPutGreengrassThingsThingNameConnectivityInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassThingsThingNameConnectivityInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass
        .things(toValue(params))
        .connectivityInfo.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassThingsThingNameConnectivityInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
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
  const mutationDefaults = getPutGreengrassThingsThingNameConnectivityInfoMutationOptions<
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

export function getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.connectors>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions/{ConnectorDefinitionVersionId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.connectors>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .connectors(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.connectors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.connectors>['versions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.greengrass.definition.connectors>['versions']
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
                  ReturnType<typeof client.greengrass.definition.connectors>['versions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .connectors(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']>[0]
  >,
) {
  return [
    'greengrass',
    '/greengrass/definition/cores/{CoreDefinitionId}/versions/{CoreDefinitionVersionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .cores(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.cores>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .cores(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.groups>['deployments']>[0]
  >,
) {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/deployments/{DeploymentId}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.groups>['deployments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .deployments(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassGroupsGroupIdDeploymentsDeploymentIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.groups>['deployments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.greengrass.groups>['deployments']
                >['status']['get']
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
                  ReturnType<typeof client.greengrass.groups>['deployments']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass
          .groups(toValue(params))
          .deployments(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.devices>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/devices/{DeviceDefinitionId}/versions/{DeviceDefinitionVersionId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.devices>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .devices(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.devices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.devices>['versions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.greengrass.definition.devices>['versions']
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
                  ReturnType<typeof client.greengrass.definition.devices>['versions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .devices(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.functions>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/functions/{FunctionDefinitionId}/versions/{FunctionDefinitionVersionId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.functions>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .functions(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.functions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.functions>['versions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.greengrass.definition.functions>['versions']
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
                  ReturnType<typeof client.greengrass.definition.functions>['versions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .functions(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>[0]
  >,
) {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/certificateauthorities/{CertificateAuthorityId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .certificateauthorities(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.greengrass.groups>['certificateauthorities']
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
                  ReturnType<typeof client.greengrass.groups>['certificateauthorities']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass
          .groups(toValue(params))
          .certificateauthorities(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
) {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/certificateauthorities/configuration/expiry',
    toValue(params),
  ] as const
}

export function getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: Parameters<
    ReturnType<
      typeof client.greengrass.groups
    >['certificateauthorities']['configuration']['expiry']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .certificateauthorities.configuration.expiry.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.greengrass.groups
        >['certificateauthorities']['configuration']['expiry']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.greengrass.groups
        >['certificateauthorities']['configuration']['expiry']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.greengrass.groups
                >['certificateauthorities']['configuration']['expiry']['get']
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
                  typeof client.greengrass.groups
                >['certificateauthorities']['configuration']['expiry']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.greengrass.groups
      >['certificateauthorities']['configuration']['expiry']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass
          .groups(toValue(params))
          .certificateauthorities.configuration.expiry.get({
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

export function getPutGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryMutationKey() {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/certificateauthorities/configuration/expiry',
    'PUT',
  ] as const
}

export function getPutGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.greengrass.groups
        >['certificateauthorities']['configuration']['expiry']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.greengrass.groups
          >['certificateauthorities']['configuration']['expiry']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.greengrass.groups
        >['certificateauthorities']['configuration']['expiry']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.greengrass.groups
        >['certificateauthorities']['configuration']['expiry']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .certificateauthorities.configuration.expiry.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.greengrass.groups
        >['certificateauthorities']['configuration']['expiry']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.greengrass.groups
                >['certificateauthorities']['configuration']['expiry']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.greengrass.groups
              >['certificateauthorities']['configuration']['expiry']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.greengrass.groups
              >['certificateauthorities']['configuration']['expiry']['put']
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
    getPutGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryMutationOptions<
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

export function getGreengrassGroupsGroupIdVersionsGroupVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.greengrass.groups>['versions']>[0]>,
) {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/versions/{GroupVersionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGreengrassGroupsGroupIdVersionsGroupVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.greengrass.groups>['versions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassGroupsGroupIdVersionsGroupVersionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassGroupsGroupIdVersionsGroupVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.greengrass.groups>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassGroupsGroupIdVersionsGroupVersionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassGroupsGroupIdVersionsGroupVersionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass
          .groups(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.loggers>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/loggers/{LoggerDefinitionId}/versions/{LoggerDefinitionVersionId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.loggers>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .loggers(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.loggers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.loggers>['versions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.greengrass.definition.loggers>['versions']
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
                  ReturnType<typeof client.greengrass.definition.loggers>['versions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .loggers(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.resources>['versions']>[0]
  >,
) {
  return [
    'greengrass',
    '/greengrass/definition/resources/{ResourceDefinitionId}/versions/{ResourceDefinitionVersionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.resources>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .resources(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.resources>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.resources>['versions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.greengrass.definition.resources>['versions']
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
                  ReturnType<typeof client.greengrass.definition.resources>['versions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .resources(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions/{SubscriptionDefinitionVersionId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.definition
        .subscriptions(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.definition.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.greengrass.definition.subscriptions>['versions']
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
                  ReturnType<typeof client.greengrass.definition.subscriptions>['versions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.definition
          .subscriptions(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassThingsThingNameRuntimeconfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>,
) {
  return ['greengrass', '/greengrass/things/{ThingName}/runtimeconfig', toValue(params)] as const
}

export function getGreengrassThingsThingNameRuntimeconfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassThingsThingNameRuntimeconfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass
        .things(toValue(params))
        .runtimeconfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassThingsThingNameRuntimeconfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassThingsThingNameRuntimeconfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassThingsThingNameRuntimeconfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass
          .things(toValue(params))
          .runtimeconfig.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGreengrassThingsThingNameRuntimeconfigMutationKey() {
  return ['greengrass', '/greengrass/things/{ThingName}/runtimeconfig', 'PUT'] as const
}

export function getPutGreengrassThingsThingNameRuntimeconfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassThingsThingNameRuntimeconfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass
        .things(toValue(params))
        .runtimeconfig.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassThingsThingNameRuntimeconfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']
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
  const mutationDefaults = getPutGreengrassThingsThingNameRuntimeconfigMutationOptions<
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

export function getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.bulk.deployments>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/bulk/deployments/{BulkDeploymentId}/detailed-reports',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.bulk.deployments>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.bulk
        .deployments(toValue(params))
        ['detailed-reports'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassBulkDeploymentsBulkDeploymentIdDetailedReports<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.bulk.deployments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.bulk
          .deployments(toValue(params))
          ['detailed-reports'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassBulkDeploymentsQueryKey(
  options?: Parameters<typeof client.greengrass.bulk.deployments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/bulk/deployments', keyArgs] as const
}

export function getGreengrassBulkDeploymentsQueryOptions(
  options?: Parameters<typeof client.greengrass.bulk.deployments.get>[0],
) {
  return {
    queryKey: getGreengrassBulkDeploymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.bulk.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassBulkDeployments<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassBulkDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.bulk.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassBulkDeploymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.bulk.deployments.get({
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

export function getPostGreengrassBulkDeploymentsMutationKey() {
  return ['greengrass', '/greengrass/bulk/deployments', 'POST'] as const
}

export function getPostGreengrassBulkDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.bulk.deployments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.bulk.deployments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.bulk.deployments.post>[0]
      options?: Parameters<typeof client.greengrass.bulk.deployments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassBulkDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.bulk.deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassBulkDeployments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.bulk.deployments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.bulk.deployments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.bulk.deployments.post>[0]
            options?: Parameters<typeof client.greengrass.bulk.deployments.post>[1]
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
  const mutationDefaults = getPostGreengrassBulkDeploymentsMutationOptions<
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

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resource-arn}', toValue(params)] as const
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
  return ['tags', '/tags/{resource-arn}', 'POST'] as const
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

export function getPostGreengrassGroupsGroupIdDeploymentsResetMutationKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}/deployments/$reset', 'POST'] as const
}

export function getPostGreengrassGroupsGroupIdDeploymentsResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassGroupsGroupIdDeploymentsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass
        .groups(toValue(params))
        .deployments.$reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassGroupsGroupIdDeploymentsReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']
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
  const mutationDefaults = getPostGreengrassGroupsGroupIdDeploymentsResetMutationOptions<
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

export function getPutGreengrassBulkDeploymentsBulkDeploymentIdStopMutationKey() {
  return ['greengrass', '/greengrass/bulk/deployments/{BulkDeploymentId}/$stop', 'PUT'] as const
}

export function getPutGreengrassBulkDeploymentsBulkDeploymentIdStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.bulk.deployments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassBulkDeploymentsBulkDeploymentIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.bulk
        .deployments(toValue(params))
        .$stop.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassBulkDeploymentsBulkDeploymentIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.bulk.deployments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']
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
  const mutationDefaults = getPutGreengrassBulkDeploymentsBulkDeploymentIdStopMutationOptions<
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
