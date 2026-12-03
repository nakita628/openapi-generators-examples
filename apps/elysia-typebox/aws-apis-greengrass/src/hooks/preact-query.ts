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

export function getGreengrassKey() {
  return ['greengrass'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getGreengrassGroupsGroupIdRoleQueryKey(
  params: Parameters<typeof client.greengrass.groups>[0],
) {
  return ['greengrass', '/greengrass/groups/{GroupId}/role', params] as const
}

export function getGreengrassGroupsGroupIdRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassGroupsGroupIdRoleQueryKey>
  >({
    queryKey: getGreengrassGroupsGroupIdRoleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass
        .groups(params)
        .role.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsGroupIdRoleQueryKey>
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
      ...getGreengrassGroupsGroupIdRoleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassGroupsGroupIdRole<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsGroupIdRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassGroupsGroupIdRoleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.groups>[0]) {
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
      const { data, error } = await client.greengrass.groups(params).role.put(body, options)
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.greengrass.groups>[0]) {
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
      const { data, error } = await client.greengrass.groups(params).role.delete(body, options)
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: Omit<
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

export function getGreengrassServiceroleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>['error'], null>,
>(options?: Parameters<typeof client.greengrass.servicerole.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassServiceroleQueryKey>
  >({
    queryKey: getGreengrassServiceroleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.servicerole.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassServiceroleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.servicerole.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGreengrassServiceroleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGreengrassServicerole<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassServiceroleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.servicerole.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGreengrassServiceroleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getGreengrassDefinitionConnectorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.greengrass.definition.connectors.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionConnectorsQueryKey>
  >({
    queryKey: getGreengrassDefinitionConnectorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition.connectors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionConnectorsQueryKey>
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
      ...getGreengrassDefinitionConnectorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionConnectors<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionConnectorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsQueryKey>
  >({
    queryKey: getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .connectors(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsQueryKey>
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
      ...getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionConnectorsConnectorDefinitionIdVersions<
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
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.connectors>[0]) {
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
        .connectors(params)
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
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    mutation?: Omit<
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

export function getGreengrassDefinitionCoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.greengrass.definition.cores.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionCoresQueryKey>
  >({
    queryKey: getGreengrassDefinitionCoresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition.cores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionCoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.cores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGreengrassDefinitionCoresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionCores<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionCoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.cores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGreengrassDefinitionCoresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/cores/{CoreDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionCoresCoreDefinitionIdVersionsQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionCoresCoreDefinitionIdVersionsQueryKey>
  >({
    queryKey: getGreengrassDefinitionCoresCoreDefinitionIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .cores(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionCoresCoreDefinitionIdVersionsQueryKey>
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
      ...getGreengrassDefinitionCoresCoreDefinitionIdVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionCoresCoreDefinitionIdVersions<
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
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionCoresCoreDefinitionIdVersionsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionCoresCoreDefinitionIdVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.cores>[0]) {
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
        .cores(params)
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
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/groups/{GroupId}/deployments', params, keyArgs] as const
}

export function getGreengrassGroupsGroupIdDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassGroupsGroupIdDeploymentsQueryKey>
  >({
    queryKey: getGreengrassGroupsGroupIdDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass
        .groups(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsGroupIdDeploymentsQueryKey>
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
      ...getGreengrassGroupsGroupIdDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassGroupsGroupIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsGroupIdDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassGroupsGroupIdDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.groups>[0]) {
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
      const { data, error } = await client.greengrass.groups(params).deployments.post(body, options)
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: Omit<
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

export function getGreengrassDefinitionDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.greengrass.definition.devices.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionDevicesQueryKey>
  >({
    queryKey: getGreengrassDefinitionDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionDevicesQueryKey>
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
      ...getGreengrassDefinitionDevicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionDevices<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionDevicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.devices>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/devices/{DeviceDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.devices>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsQueryKey>
  >({
    queryKey: getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .devices(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsQueryKey>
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
      ...getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionDevicesDeviceDefinitionIdVersions<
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
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.devices>[0]) {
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
        .devices(params)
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
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getGreengrassDefinitionFunctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.greengrass.definition.functions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionFunctionsQueryKey>
  >({
    queryKey: getGreengrassDefinitionFunctionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionFunctionsQueryKey>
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
      ...getGreengrassDefinitionFunctionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionFunctions<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionFunctionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.functions>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/functions/{FunctionDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.functions>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsQueryKey>
  >({
    queryKey: getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .functions(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsQueryKey>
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
      ...getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionFunctionsFunctionDefinitionIdVersions<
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
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.functions>[0]) {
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
        .functions(params)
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
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    mutation?: Omit<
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

export function getGreengrassGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.greengrass.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.greengrass.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassGroupsQueryKey>
  >({
    queryKey: getGreengrassGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.greengrass.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGreengrassGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGreengrassGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.greengrass.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGreengrassGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.greengrass.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.greengrass.groups.post>[0]
          options?: Parameters<typeof client.greengrass.groups.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.greengrass.groups>[0],
) {
  return ['greengrass', '/greengrass/groups/{GroupId}/certificateauthorities', params] as const
}

export function getGreengrassGroupsGroupIdCertificateauthoritiesQueryOptions<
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassGroupsGroupIdCertificateauthoritiesQueryKey>
  >({
    queryKey: getGreengrassGroupsGroupIdCertificateauthoritiesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass
        .groups(params)
        .certificateauthorities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsGroupIdCertificateauthoritiesQueryKey>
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
      ...getGreengrassGroupsGroupIdCertificateauthoritiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassGroupsGroupIdCertificateauthorities<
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsGroupIdCertificateauthoritiesQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGreengrassGroupsGroupIdCertificateauthoritiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.groups>[0]) {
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
        .groups(params)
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/groups/{GroupId}/versions', params, keyArgs] as const
}

export function getGreengrassGroupsGroupIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassGroupsGroupIdVersionsQueryKey>
  >({
    queryKey: getGreengrassGroupsGroupIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass
        .groups(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsGroupIdVersionsQueryKey>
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
      ...getGreengrassGroupsGroupIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassGroupsGroupIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsGroupIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassGroupsGroupIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.groups>[0]) {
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
      const { data, error } = await client.greengrass.groups(params).versions.post(body, options)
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: Omit<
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

export function getGreengrassDefinitionLoggersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.greengrass.definition.loggers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionLoggersQueryKey>
  >({
    queryKey: getGreengrassDefinitionLoggersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition.loggers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionLoggersQueryKey>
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
      ...getGreengrassDefinitionLoggersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionLoggers<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionLoggersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.loggers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionLoggersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/loggers/{LoggerDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsQueryKey>
  >({
    queryKey: getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .loggers(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsQueryKey>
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
      ...getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionLoggersLoggerDefinitionIdVersions<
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
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.loggers>[0]) {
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
        .loggers(params)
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
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getGreengrassDefinitionResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.greengrass.definition.resources.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionResourcesQueryKey>
  >({
    queryKey: getGreengrassDefinitionResourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionResourcesQueryKey>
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
      ...getGreengrassDefinitionResourcesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionResources<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionResourcesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.resources>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/resources/{ResourceDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionResourcesResourceDefinitionIdVersionsQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.resources>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionResourcesResourceDefinitionIdVersionsQueryKey>
  >({
    queryKey: getGreengrassDefinitionResourcesResourceDefinitionIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .resources(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionResourcesResourceDefinitionIdVersionsQueryKey>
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
      ...getGreengrassDefinitionResourcesResourceDefinitionIdVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionResourcesResourceDefinitionIdVersions<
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
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionResourcesResourceDefinitionIdVersionsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionResourcesResourceDefinitionIdVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.resources>[0]) {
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
        .resources(params)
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
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    mutation?: Omit<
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

export function getGreengrassDefinitionSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.greengrass.definition.subscriptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionSubscriptionsQueryKey>
  >({
    queryKey: getGreengrassDefinitionSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionSubscriptionsQueryKey>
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
      ...getGreengrassDefinitionSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionSubscriptions<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.definition.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsQueryKey>
  >({
    queryKey: getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .subscriptions(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsQueryKey
        >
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
      ...getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions<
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.subscriptions>[0]) {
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
        .subscriptions(params)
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
) {
  return [
    'greengrass',
    '/greengrass/definition/connectors/{ConnectorDefinitionId}',
    params,
  ] as const
}

export function getGreengrassDefinitionConnectorsConnectorDefinitionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionConnectorsConnectorDefinitionIdQueryKey>
  >({
    queryKey: getGreengrassDefinitionConnectorsConnectorDefinitionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .connectors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionConnectorsConnectorDefinitionIdQueryKey>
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
      ...getGreengrassDefinitionConnectorsConnectorDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionConnectorsConnectorDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionConnectorsConnectorDefinitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionConnectorsConnectorDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.connectors>[0]) {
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
        .connectors(params)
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
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.greengrass.definition.connectors>[0]) {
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
        .connectors(params)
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
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.greengrass.definition.connectors>['delete']
          >[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.greengrass.definition.cores>[0],
) {
  return ['greengrass', '/greengrass/definition/cores/{CoreDefinitionId}', params] as const
}

export function getGreengrassDefinitionCoresCoreDefinitionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionCoresCoreDefinitionIdQueryKey>
  >({
    queryKey: getGreengrassDefinitionCoresCoreDefinitionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .cores(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionCoresCoreDefinitionIdQueryKey>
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
      ...getGreengrassDefinitionCoresCoreDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionCoresCoreDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionCoresCoreDefinitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionCoresCoreDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.cores>[0]) {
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
      const { data, error } = await client.greengrass.definition.cores(params).put(body, options)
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
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.greengrass.definition.cores>[0]) {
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
      const { data, error } = await client.greengrass.definition.cores(params).delete(body, options)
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
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.greengrass.definition.devices>[0],
) {
  return ['greengrass', '/greengrass/definition/devices/{DeviceDefinitionId}', params] as const
}

export function getGreengrassDefinitionDevicesDeviceDefinitionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionDevicesDeviceDefinitionIdQueryKey>
  >({
    queryKey: getGreengrassDefinitionDevicesDeviceDefinitionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionDevicesDeviceDefinitionIdQueryKey>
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
      ...getGreengrassDefinitionDevicesDeviceDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionDevicesDeviceDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionDevicesDeviceDefinitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionDevicesDeviceDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.devices>[0]) {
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
      const { data, error } = await client.greengrass.definition.devices(params).put(body, options)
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
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.greengrass.definition.devices>[0]) {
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
        .devices(params)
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
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.greengrass.definition.functions>[0],
) {
  return ['greengrass', '/greengrass/definition/functions/{FunctionDefinitionId}', params] as const
}

export function getGreengrassDefinitionFunctionsFunctionDefinitionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionFunctionsFunctionDefinitionIdQueryKey>
  >({
    queryKey: getGreengrassDefinitionFunctionsFunctionDefinitionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .functions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionFunctionsFunctionDefinitionIdQueryKey>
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
      ...getGreengrassDefinitionFunctionsFunctionDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionFunctionsFunctionDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionFunctionsFunctionDefinitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionFunctionsFunctionDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.functions>[0]) {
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
        .functions(params)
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
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.greengrass.definition.functions>[0]) {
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
        .functions(params)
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
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.greengrass.definition.functions>['delete']
          >[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.greengrass.groups>[0],
) {
  return ['greengrass', '/greengrass/groups/{GroupId}', params] as const
}

export function getGreengrassGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassGroupsGroupIdQueryKey>
  >({
    queryKey: getGreengrassGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsGroupIdQueryKey>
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
      ...getGreengrassGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.groups>[0]) {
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
      const { data, error } = await client.greengrass.groups(params).put(body, options)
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.greengrass.groups>[0]) {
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
      const { data, error } = await client.greengrass.groups(params).delete(body, options)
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
) {
  return ['greengrass', '/greengrass/definition/loggers/{LoggerDefinitionId}', params] as const
}

export function getGreengrassDefinitionLoggersLoggerDefinitionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionLoggersLoggerDefinitionIdQueryKey>
  >({
    queryKey: getGreengrassDefinitionLoggersLoggerDefinitionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .loggers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionLoggersLoggerDefinitionIdQueryKey>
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
      ...getGreengrassDefinitionLoggersLoggerDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionLoggersLoggerDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionLoggersLoggerDefinitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionLoggersLoggerDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.loggers>[0]) {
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
      const { data, error } = await client.greengrass.definition.loggers(params).put(body, options)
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
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.greengrass.definition.loggers>[0]) {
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
        .loggers(params)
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
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.greengrass.definition.resources>[0],
) {
  return ['greengrass', '/greengrass/definition/resources/{ResourceDefinitionId}', params] as const
}

export function getGreengrassDefinitionResourcesResourceDefinitionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionResourcesResourceDefinitionIdQueryKey>
  >({
    queryKey: getGreengrassDefinitionResourcesResourceDefinitionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .resources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionResourcesResourceDefinitionIdQueryKey>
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
      ...getGreengrassDefinitionResourcesResourceDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionResourcesResourceDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionResourcesResourceDefinitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionResourcesResourceDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.resources>[0]) {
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
        .resources(params)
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
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.greengrass.definition.resources>[0]) {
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
        .resources(params)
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
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.greengrass.definition.resources>['delete']
          >[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
) {
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}',
    params,
  ] as const
}

export function getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdQueryKey>
  >({
    queryKey: getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdQueryKey>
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
      ...getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionSubscriptionsSubscriptionDefinitionId<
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.definition.subscriptions>[0]) {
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
        .subscriptions(params)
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.greengrass.definition.subscriptions>['put']
          >[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.greengrass.definition.subscriptions>[0]) {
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
        .subscriptions(params)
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
) {
  return ['greengrass', '/greengrass/bulk/deployments/{BulkDeploymentId}/status', params] as const
}

export function getGreengrassBulkDeploymentsBulkDeploymentIdStatusQueryOptions<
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
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassBulkDeploymentsBulkDeploymentIdStatusQueryKey>
  >({
    queryKey: getGreengrassBulkDeploymentsBulkDeploymentIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.bulk
        .deployments(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassBulkDeploymentsBulkDeploymentIdStatusQueryKey>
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
      ...getGreengrassBulkDeploymentsBulkDeploymentIdStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassBulkDeploymentsBulkDeploymentIdStatus<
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
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassBulkDeploymentsBulkDeploymentIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassBulkDeploymentsBulkDeploymentIdStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGreengrassThingsThingNameConnectivityInfoQueryKey(
  params: Parameters<typeof client.greengrass.things>[0],
) {
  return ['greengrass', '/greengrass/things/{ThingName}/connectivityInfo', params] as const
}

export function getGreengrassThingsThingNameConnectivityInfoQueryOptions<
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
  params: Parameters<typeof client.greengrass.things>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassThingsThingNameConnectivityInfoQueryKey>
  >({
    queryKey: getGreengrassThingsThingNameConnectivityInfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass
        .things(params)
        .connectivityInfo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassThingsThingNameConnectivityInfoQueryKey>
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
      ...getGreengrassThingsThingNameConnectivityInfoQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassThingsThingNameConnectivityInfo<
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
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassThingsThingNameConnectivityInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassThingsThingNameConnectivityInfoQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.things>[0]) {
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
        .things(params)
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
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions/{ConnectorDefinitionVersionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdQueryKey
    >
  >({
    queryKey:
      getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .connectors(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['versions']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdQueryKey
        >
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
      ...getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionId<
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
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryKey(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']>[0],
) {
  return [
    'greengrass',
    '/greengrass/definition/cores/{CoreDefinitionId}/versions/{CoreDefinitionVersionId}',
    params,
    params2,
  ] as const
}

export function getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryKey
    >
  >({
    queryKey: getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .cores(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryKey
        >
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
      ...getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionId<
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
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryKey(
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']>[0],
) {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/deployments/{DeploymentId}/status',
    params,
    params2,
  ] as const
}

export function getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryOptions<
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
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryKey>
  >({
    queryKey: getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass
        .groups(params)
        .deployments(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryKey>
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
      ...getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassGroupsGroupIdDeploymentsDeploymentIdStatus<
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
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryKey(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.devices>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/devices/{DeviceDefinitionId}/versions/{DeviceDefinitionVersionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.devices>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryKey
    >
  >({
    queryKey:
      getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .devices(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.devices>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryKey
        >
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
      ...getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionId<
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
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.devices>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryKey(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.functions>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/functions/{FunctionDefinitionId}/versions/{FunctionDefinitionVersionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.functions>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryKey
    >
  >({
    queryKey:
      getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .functions(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.functions>['versions']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryKey
        >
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
      ...getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionId<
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
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.functions>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryKey(
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>[0],
) {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/certificateauthorities/{CertificateAuthorityId}',
    params,
    params2,
  ] as const
}

export function getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryOptions<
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
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryKey
    >
  >({
    queryKey: getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass
        .groups(params)
        .certificateauthorities(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryKey
        >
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
      ...getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityId<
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
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryKey(
  params: Parameters<typeof client.greengrass.groups>[0],
) {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/certificateauthorities/configuration/expiry',
    params,
  ] as const
}

export function getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryOptions<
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: Parameters<
    ReturnType<
      typeof client.greengrass.groups
    >['certificateauthorities']['configuration']['expiry']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryKey>
  >({
    queryKey: getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass
        .groups(params)
        .certificateauthorities.configuration.expiry.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryKey
        >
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
      ...getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry<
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.groups>[0]) {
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
        .groups(params)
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['versions']>[0],
) {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/versions/{GroupVersionId}',
    params,
    params2,
  ] as const
}

export function getGreengrassGroupsGroupIdVersionsGroupVersionIdQueryOptions<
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
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassGroupsGroupIdVersionsGroupVersionIdQueryKey>
  >({
    queryKey: getGreengrassGroupsGroupIdVersionsGroupVersionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass
        .groups(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsGroupIdVersionsGroupVersionIdQueryKey>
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
      ...getGreengrassGroupsGroupIdVersionsGroupVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassGroupsGroupIdVersionsGroupVersionId<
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
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsGroupIdVersionsGroupVersionIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGreengrassGroupsGroupIdVersionsGroupVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryKey(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/loggers/{LoggerDefinitionId}/versions/{LoggerDefinitionVersionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryKey
    >
  >({
    queryKey:
      getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .loggers(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryKey
        >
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
      ...getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionId<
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
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryKey(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.resources>['versions']>[0],
) {
  return [
    'greengrass',
    '/greengrass/definition/resources/{ResourceDefinitionId}/versions/{ResourceDefinitionVersionId}',
    params,
    params2,
  ] as const
}

export function getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.resources>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryKey
    >
  >({
    queryKey:
      getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .resources(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.resources>['versions']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryKey
        >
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
      ...getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionId<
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
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.resources>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryKey(
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions/{SubscriptionDefinitionVersionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryOptions<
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryKey
    >
  >({
    queryKey:
      getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.definition
        .subscriptions(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryKey
        >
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
      ...getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionId<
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
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGreengrassThingsThingNameRuntimeconfigQueryKey(
  params: Parameters<typeof client.greengrass.things>[0],
) {
  return ['greengrass', '/greengrass/things/{ThingName}/runtimeconfig', params] as const
}

export function getGreengrassThingsThingNameRuntimeconfigQueryOptions<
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
  params: Parameters<typeof client.greengrass.things>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassThingsThingNameRuntimeconfigQueryKey>
  >({
    queryKey: getGreengrassThingsThingNameRuntimeconfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass
        .things(params)
        .runtimeconfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassThingsThingNameRuntimeconfigQueryKey>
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
      ...getGreengrassThingsThingNameRuntimeconfigQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassThingsThingNameRuntimeconfig<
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
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassThingsThingNameRuntimeconfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGreengrassThingsThingNameRuntimeconfigQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.greengrass.things>[0]) {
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
        .things(params)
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
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>>,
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
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/bulk/deployments/{BulkDeploymentId}/detailed-reports',
    params,
    keyArgs,
  ] as const
}

export function getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsQueryOptions<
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
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsQueryKey>
  >({
    queryKey: getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.bulk
        .deployments(params)
        ['detailed-reports'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsQueryKey>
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
      ...getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGreengrassBulkDeploymentsBulkDeploymentIdDetailedReports<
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
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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

export function getGreengrassBulkDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.greengrass.bulk.deployments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGreengrassBulkDeploymentsQueryKey>
  >({
    queryKey: getGreengrassBulkDeploymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.greengrass.bulk.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassBulkDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.bulk.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGreengrassBulkDeploymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGreengrassBulkDeployments<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassBulkDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.bulk.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGreengrassBulkDeploymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resource-arn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resource-arn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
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
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.greengrass.groups>[0]) {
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
        .groups(params)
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
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.greengrass.bulk.deployments>[0]) {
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
        .deployments(params)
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
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: {
    mutation?: Omit<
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
