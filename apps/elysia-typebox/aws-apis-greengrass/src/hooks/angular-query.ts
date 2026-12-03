import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectGreengrassGroupsGroupIdRole<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassGroupsGroupIdRoleQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPutGreengrassGroupsGroupIdRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGreengrassGroupsGroupIdRoleMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteGreengrassGroupsGroupIdRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGreengrassGroupsGroupIdRoleMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassServicerole<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGreengrassServiceroleQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGreengrassServiceroleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGreengrassServiceroleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionConnectors<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionConnectorsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPostGreengrassDefinitionConnectors<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.connectors.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassDefinitionConnectorsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionConnectorsConnectorDefinitionIdVersions<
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
  params: () => Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostGreengrassDefinitionConnectorsConnectorDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionCores<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGreengrassDefinitionCoresQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostGreengrassDefinitionCores<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.cores.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassDefinitionCoresMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionCoresCoreDefinitionIdVersions<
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
  params: () => Parameters<typeof client.greengrass.definition.cores>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionCoresCoreDefinitionIdVersionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostGreengrassDefinitionCoresCoreDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.cores>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGreengrassDefinitionCoresCoreDefinitionIdVersionsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassGroupsGroupIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassGroupsGroupIdDeploymentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostGreengrassGroupsGroupIdDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassGroupsGroupIdDeploymentsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionDevices<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGreengrassDefinitionDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostGreengrassDefinitionDevices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.devices.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassDefinitionDevicesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionDevicesDeviceDefinitionIdVersions<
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
  params: () => Parameters<typeof client.greengrass.definition.devices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostGreengrassDefinitionDevicesDeviceDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.devices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGreengrassDefinitionDevicesDeviceDefinitionIdVersionsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionFunctions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionFunctionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPostGreengrassDefinitionFunctions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.functions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassDefinitionFunctionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionFunctionsFunctionDefinitionIdVersions<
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
  params: () => Parameters<typeof client.greengrass.definition.functions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostGreengrassDefinitionFunctionsFunctionDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.functions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.greengrass.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGreengrassGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.groups.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGreengrassGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostGreengrassGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassGroupsGroupIdCertificateauthorities<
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
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassGroupsGroupIdCertificateauthoritiesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostGreengrassGroupsGroupIdCertificateauthorities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassGroupsGroupIdCertificateauthoritiesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassGroupsGroupIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassGroupsGroupIdVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostGreengrassGroupsGroupIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassGroupsGroupIdVersionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionLoggers<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGreengrassDefinitionLoggersQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostGreengrassDefinitionLoggers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.loggers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassDefinitionLoggersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionLoggersLoggerDefinitionIdVersions<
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
  params: () => Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostGreengrassDefinitionLoggersLoggerDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGreengrassDefinitionLoggersLoggerDefinitionIdVersionsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionResources<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionResourcesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPostGreengrassDefinitionResources<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.resources.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassDefinitionResourcesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionResourcesResourceDefinitionIdVersions<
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
  params: () => Parameters<typeof client.greengrass.definition.resources>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionResourcesResourceDefinitionIdVersionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostGreengrassDefinitionResourcesResourceDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.resources>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGreengrassDefinitionResourcesResourceDefinitionIdVersionsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostGreengrassUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.updates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassUpdatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPostGreengrassDefinitionSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassDefinitionSubscriptionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions<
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
  params: () => Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionConnectorsConnectorDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionConnectorsConnectorDefinitionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutGreengrassDefinitionConnectorsConnectorDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutGreengrassDefinitionConnectorsConnectorDefinitionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteGreengrassDefinitionConnectorsConnectorDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteGreengrassDefinitionConnectorsConnectorDefinitionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionCoresCoreDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.greengrass.definition.cores>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionCoresCoreDefinitionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutGreengrassDefinitionCoresCoreDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.cores>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGreengrassDefinitionCoresCoreDefinitionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteGreengrassDefinitionCoresCoreDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.cores>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGreengrassDefinitionCoresCoreDefinitionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionDevicesDeviceDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.greengrass.definition.devices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionDevicesDeviceDefinitionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutGreengrassDefinitionDevicesDeviceDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.devices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGreengrassDefinitionDevicesDeviceDefinitionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteGreengrassDefinitionDevicesDeviceDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.devices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGreengrassDefinitionDevicesDeviceDefinitionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionFunctionsFunctionDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.greengrass.definition.functions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionFunctionsFunctionDefinitionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutGreengrassDefinitionFunctionsFunctionDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.functions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGreengrassDefinitionFunctionsFunctionDefinitionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteGreengrassDefinitionFunctionsFunctionDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.functions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteGreengrassDefinitionFunctionsFunctionDefinitionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassGroupsGroupIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPutGreengrassGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGreengrassGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteGreengrassGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGreengrassGroupsGroupIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionLoggersLoggerDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionLoggersLoggerDefinitionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutGreengrassDefinitionLoggersLoggerDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGreengrassDefinitionLoggersLoggerDefinitionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteGreengrassDefinitionLoggersLoggerDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGreengrassDefinitionLoggersLoggerDefinitionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionResourcesResourceDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.greengrass.definition.resources>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionResourcesResourceDefinitionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutGreengrassDefinitionResourcesResourceDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.resources>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGreengrassDefinitionResourcesResourceDefinitionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteGreengrassDefinitionResourcesResourceDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.resources>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteGreengrassDefinitionResourcesResourceDefinitionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionSubscriptionsSubscriptionDefinitionId<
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
  params: () => Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutGreengrassDefinitionSubscriptionsSubscriptionDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassBulkDeploymentsBulkDeploymentIdStatus<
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
  params: () => Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassBulkDeploymentsBulkDeploymentIdStatusQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectGreengrassThingsThingNameConnectivityInfo<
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
  params: () => Parameters<typeof client.greengrass.things>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassThingsThingNameConnectivityInfoQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutGreengrassThingsThingNameConnectivityInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.things>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGreengrassThingsThingNameConnectivityInfoMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionId<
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
  params: () => Parameters<typeof client.greengrass.definition.connectors>[0],
  params2: () => Parameters<
    ReturnType<typeof client.greengrass.definition.connectors>['versions']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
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

export function injectGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionId<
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
  params: () => Parameters<typeof client.greengrass.definition.cores>[0],
  params2: () => Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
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

export function injectGreengrassGroupsGroupIdDeploymentsDeploymentIdStatus<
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
  params: () => Parameters<typeof client.greengrass.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.greengrass.groups>['deployments']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionId<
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
  params: () => Parameters<typeof client.greengrass.definition.devices>[0],
  params2: () => Parameters<ReturnType<typeof client.greengrass.definition.devices>['versions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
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

export function injectGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionId<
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
  params: () => Parameters<typeof client.greengrass.definition.functions>[0],
  params2: () => Parameters<
    ReturnType<typeof client.greengrass.definition.functions>['versions']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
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

export function injectGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityId<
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
  params: () => Parameters<typeof client.greengrass.groups>[0],
  params2: () => Parameters<
    ReturnType<typeof client.greengrass.groups>['certificateauthorities']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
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

export function injectGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry<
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
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPutGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry<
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
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassGroupsGroupIdVersionsGroupVersionId<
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
  params: () => Parameters<typeof client.greengrass.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.greengrass.groups>['versions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassGroupsGroupIdVersionsGroupVersionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionId<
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
  params: () => Parameters<typeof client.greengrass.definition.loggers>[0],
  params2: () => Parameters<ReturnType<typeof client.greengrass.definition.loggers>['versions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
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

export function injectGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionId<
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
  params: () => Parameters<typeof client.greengrass.definition.resources>[0],
  params2: () => Parameters<
    ReturnType<typeof client.greengrass.definition.resources>['versions']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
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

export function injectGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionId<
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
  params: () => Parameters<typeof client.greengrass.definition.subscriptions>[0],
  params2: () => Parameters<
    ReturnType<typeof client.greengrass.definition.subscriptions>['versions']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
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

export function injectGreengrassThingsThingNameRuntimeconfig<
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
  params: () => Parameters<typeof client.greengrass.things>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassThingsThingNameRuntimeconfigQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutGreengrassThingsThingNameRuntimeconfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.things>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGreengrassThingsThingNameRuntimeconfigMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectGreengrassBulkDeploymentsBulkDeploymentIdDetailedReports<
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
  params: () => Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectGreengrassBulkDeployments<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGreengrassBulkDeploymentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostGreengrassBulkDeployments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.bulk.deployments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassBulkDeploymentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostGreengrassGroupsGroupIdDeploymentsReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.groups>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGreengrassGroupsGroupIdDeploymentsResetMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPutGreengrassBulkDeploymentsBulkDeploymentIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGreengrassBulkDeploymentsBulkDeploymentIdStopMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
