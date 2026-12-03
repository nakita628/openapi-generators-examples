import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAuthKey() {
  return ['auth'] as const
}

export function getDataSourcesKey() {
  return ['data-sources'] as const
}

export function getEntitiesKey() {
  return ['entities'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getInfoKey() {
  return ['info'] as const
}

export function getInfraKey() {
  return ['infra'] as const
}

export function getMicroSegKey() {
  return ['micro-seg'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getPostAuthTokenMutationKey() {
  return ['auth', '/auth/token', 'POST'] as const
}

export function getPostAuthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.token.post>[0]
      options?: Parameters<typeof client.auth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.token.post>[0]
          options?: Parameters<typeof client.auth.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAuthTokenMutationKey() {
  return ['auth', '/auth/token', 'DELETE'] as const
}

export function getDeleteAuthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.token.delete>[0]
      options?: Parameters<typeof client.auth.token.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.token.delete>[0]
          options?: Parameters<typeof client.auth.token.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAuthTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDataSourcesAristaSwitchesQueryKey() {
  return ['data-sources', '/data-sources/arista-switches'] as const
}

export function getDataSourcesAristaSwitchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['data-sources']['arista-switches']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesAristaSwitchesQueryKey>
  >({
    queryKey: getDataSourcesAristaSwitchesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']['arista-switches'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesAristaSwitches<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesAristaSwitchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['arista-switches']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataSourcesAristaSwitchesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostDataSourcesAristaSwitchesMutationKey() {
  return ['data-sources', '/data-sources/arista-switches', 'POST'] as const
}

export function getPostDataSourcesAristaSwitchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesAristaSwitchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['arista-switches'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesAristaSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[0]
          options?: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataSourcesAristaSwitchesMutationOptions<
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

export function getDataSourcesAristaSwitchesIdQueryKey(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
) {
  return ['data-sources', '/data-sources/arista-switches/{id}', params] as const
}

export function getDataSourcesAristaSwitchesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesAristaSwitchesIdQueryKey>
  >({
    queryKey: getDataSourcesAristaSwitchesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesAristaSwitchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesAristaSwitchesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesAristaSwitchesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesAristaSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}', 'PUT'] as const
}

export function getPutDataSourcesAristaSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['arista-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesAristaSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesAristaSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['put']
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
    const mutationDefaults = getPutDataSourcesAristaSwitchesIdMutationOptions<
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

export function getDeleteDataSourcesAristaSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesAristaSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['arista-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesAristaSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteDataSourcesAristaSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']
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
    const mutationDefaults = getDeleteDataSourcesAristaSwitchesIdMutationOptions<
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

export function getPostDataSourcesAristaSwitchesIdDisableMutationKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesAristaSwitchesIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['arista-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesAristaSwitchesIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](params)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesAristaSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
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
    const mutationDefaults = getPostDataSourcesAristaSwitchesIdDisableMutationOptions<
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

export function getPostDataSourcesAristaSwitchesIdEnableMutationKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesAristaSwitchesIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['arista-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesAristaSwitchesIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](params)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesAristaSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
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
    const mutationDefaults = getPostDataSourcesAristaSwitchesIdEnableMutationOptions<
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

export function getDataSourcesAristaSwitchesIdSnmpConfigQueryKey(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
) {
  return ['data-sources', '/data-sources/arista-switches/{id}/snmp-config', params] as const
}

export function getDataSourcesAristaSwitchesIdSnmpConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesAristaSwitchesIdSnmpConfigQueryKey>
  >({
    queryKey: getDataSourcesAristaSwitchesIdSnmpConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](params)
        ['snmp-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesAristaSwitchesIdSnmpConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesAristaSwitchesIdSnmpConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesAristaSwitchesIdSnmpConfigQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutDataSourcesAristaSwitchesIdSnmpConfigMutationKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}/snmp-config', 'PUT'] as const
}

export function getPutDataSourcesAristaSwitchesIdSnmpConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['arista-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesAristaSwitchesIdSnmpConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['arista-switches'](params)
        ['snmp-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesAristaSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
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
    const mutationDefaults = getPutDataSourcesAristaSwitchesIdSnmpConfigMutationOptions<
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

export function getDataSourcesBrocadeSwitchesQueryKey() {
  return ['data-sources', '/data-sources/brocade-switches'] as const
}

export function getDataSourcesBrocadeSwitchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['data-sources']['brocade-switches']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesBrocadeSwitchesQueryKey>
  >({
    queryKey: getDataSourcesBrocadeSwitchesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']['brocade-switches'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesBrocadeSwitches<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesBrocadeSwitchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['brocade-switches']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataSourcesBrocadeSwitchesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostDataSourcesBrocadeSwitchesMutationKey() {
  return ['data-sources', '/data-sources/brocade-switches', 'POST'] as const
}

export function getPostDataSourcesBrocadeSwitchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesBrocadeSwitchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['brocade-switches'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesBrocadeSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[0]
          options?: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataSourcesBrocadeSwitchesMutationOptions<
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

export function getDataSourcesBrocadeSwitchesIdQueryKey(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
) {
  return ['data-sources', '/data-sources/brocade-switches/{id}', params] as const
}

export function getDataSourcesBrocadeSwitchesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: Parameters<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesBrocadeSwitchesIdQueryKey>
  >({
    queryKey: getDataSourcesBrocadeSwitchesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesBrocadeSwitchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesBrocadeSwitchesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesBrocadeSwitchesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesBrocadeSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}', 'PUT'] as const
}

export function getPutDataSourcesBrocadeSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesBrocadeSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesBrocadeSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']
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
    const mutationDefaults = getPutDataSourcesBrocadeSwitchesIdMutationOptions<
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

export function getDeleteDataSourcesBrocadeSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesBrocadeSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesBrocadeSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteDataSourcesBrocadeSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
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
    const mutationDefaults = getDeleteDataSourcesBrocadeSwitchesIdMutationOptions<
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

export function getPostDataSourcesBrocadeSwitchesIdDisableMutationKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesBrocadeSwitchesIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesBrocadeSwitchesIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](params)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesBrocadeSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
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
    const mutationDefaults = getPostDataSourcesBrocadeSwitchesIdDisableMutationOptions<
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

export function getPostDataSourcesBrocadeSwitchesIdEnableMutationKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesBrocadeSwitchesIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesBrocadeSwitchesIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](params)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesBrocadeSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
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
    const mutationDefaults = getPostDataSourcesBrocadeSwitchesIdEnableMutationOptions<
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

export function getDataSourcesBrocadeSwitchesIdSnmpConfigQueryKey(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
) {
  return ['data-sources', '/data-sources/brocade-switches/{id}/snmp-config', params] as const
}

export function getDataSourcesBrocadeSwitchesIdSnmpConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesBrocadeSwitchesIdSnmpConfigQueryKey>
  >({
    queryKey: getDataSourcesBrocadeSwitchesIdSnmpConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](params)
        ['snmp-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesBrocadeSwitchesIdSnmpConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesBrocadeSwitchesIdSnmpConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesBrocadeSwitchesIdSnmpConfigQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutDataSourcesBrocadeSwitchesIdSnmpConfigMutationKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}/snmp-config', 'PUT'] as const
}

export function getPutDataSourcesBrocadeSwitchesIdSnmpConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesBrocadeSwitchesIdSnmpConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['brocade-switches'](params)
        ['snmp-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesBrocadeSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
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
    const mutationDefaults = getPutDataSourcesBrocadeSwitchesIdSnmpConfigMutationOptions<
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

export function getDataSourcesCheckpointFirewallsQueryKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls'] as const
}

export function getDataSourcesCheckpointFirewallsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesCheckpointFirewallsQueryKey>
  >({
    queryKey: getDataSourcesCheckpointFirewallsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']['checkpoint-firewalls'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesCheckpointFirewalls<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesCheckpointFirewallsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesCheckpointFirewallsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostDataSourcesCheckpointFirewallsMutationKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls', 'POST'] as const
}

export function getPostDataSourcesCheckpointFirewallsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesCheckpointFirewallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['checkpoint-firewalls'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesCheckpointFirewalls<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[0]
          options?: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataSourcesCheckpointFirewallsMutationOptions<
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

export function getDataSourcesCheckpointFirewallsIdQueryKey(
  params: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
) {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}', params] as const
}

export function getDataSourcesCheckpointFirewallsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesCheckpointFirewallsIdQueryKey>
  >({
    queryKey: getDataSourcesCheckpointFirewallsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['checkpoint-firewalls'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesCheckpointFirewallsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesCheckpointFirewallsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesCheckpointFirewallsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesCheckpointFirewallsIdMutationKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}', 'PUT'] as const
}

export function getPutDataSourcesCheckpointFirewallsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesCheckpointFirewallsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['checkpoint-firewalls'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesCheckpointFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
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
    const mutationDefaults = getPutDataSourcesCheckpointFirewallsIdMutationOptions<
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

export function getDeleteDataSourcesCheckpointFirewallsIdMutationKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesCheckpointFirewallsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesCheckpointFirewallsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['checkpoint-firewalls'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteDataSourcesCheckpointFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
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
    const mutationDefaults = getDeleteDataSourcesCheckpointFirewallsIdMutationOptions<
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

export function getPostDataSourcesCheckpointFirewallsIdDisableMutationKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesCheckpointFirewallsIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesCheckpointFirewallsIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['checkpoint-firewalls'](params)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesCheckpointFirewallsIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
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
    const mutationDefaults = getPostDataSourcesCheckpointFirewallsIdDisableMutationOptions<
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

export function getPostDataSourcesCheckpointFirewallsIdEnableMutationKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesCheckpointFirewallsIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesCheckpointFirewallsIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['checkpoint-firewalls'](params)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesCheckpointFirewallsIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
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
    const mutationDefaults = getPostDataSourcesCheckpointFirewallsIdEnableMutationOptions<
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

export function getDataSourcesCiscoSwitchesQueryKey() {
  return ['data-sources', '/data-sources/cisco-switches'] as const
}

export function getDataSourcesCiscoSwitchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['data-sources']['cisco-switches']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesCiscoSwitchesQueryKey>
  >({
    queryKey: getDataSourcesCiscoSwitchesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']['cisco-switches'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesCiscoSwitches<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesCiscoSwitchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['cisco-switches']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataSourcesCiscoSwitchesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostDataSourcesCiscoSwitchesMutationKey() {
  return ['data-sources', '/data-sources/cisco-switches', 'POST'] as const
}

export function getPostDataSourcesCiscoSwitchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesCiscoSwitchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['cisco-switches'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesCiscoSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[0]
          options?: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataSourcesCiscoSwitchesMutationOptions<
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

export function getDataSourcesCiscoSwitchesIdQueryKey(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
) {
  return ['data-sources', '/data-sources/cisco-switches/{id}', params] as const
}

export function getDataSourcesCiscoSwitchesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesCiscoSwitchesIdQueryKey>
  >({
    queryKey: getDataSourcesCiscoSwitchesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesCiscoSwitchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesCiscoSwitchesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesCiscoSwitchesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesCiscoSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}', 'PUT'] as const
}

export function getPutDataSourcesCiscoSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesCiscoSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesCiscoSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']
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
    const mutationDefaults = getPutDataSourcesCiscoSwitchesIdMutationOptions<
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

export function getDeleteDataSourcesCiscoSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesCiscoSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesCiscoSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteDataSourcesCiscoSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']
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
    const mutationDefaults = getDeleteDataSourcesCiscoSwitchesIdMutationOptions<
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

export function getPostDataSourcesCiscoSwitchesIdDisableMutationKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesCiscoSwitchesIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesCiscoSwitchesIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](params)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesCiscoSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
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
    const mutationDefaults = getPostDataSourcesCiscoSwitchesIdDisableMutationOptions<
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

export function getPostDataSourcesCiscoSwitchesIdEnableMutationKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesCiscoSwitchesIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesCiscoSwitchesIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](params)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesCiscoSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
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
    const mutationDefaults = getPostDataSourcesCiscoSwitchesIdEnableMutationOptions<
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

export function getDataSourcesCiscoSwitchesIdSnmpConfigQueryKey(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
) {
  return ['data-sources', '/data-sources/cisco-switches/{id}/snmp-config', params] as const
}

export function getDataSourcesCiscoSwitchesIdSnmpConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesCiscoSwitchesIdSnmpConfigQueryKey>
  >({
    queryKey: getDataSourcesCiscoSwitchesIdSnmpConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](params)
        ['snmp-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesCiscoSwitchesIdSnmpConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesCiscoSwitchesIdSnmpConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesCiscoSwitchesIdSnmpConfigQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutDataSourcesCiscoSwitchesIdSnmpConfigMutationKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}/snmp-config', 'PUT'] as const
}

export function getPutDataSourcesCiscoSwitchesIdSnmpConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesCiscoSwitchesIdSnmpConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['cisco-switches'](params)
        ['snmp-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesCiscoSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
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
    const mutationDefaults = getPutDataSourcesCiscoSwitchesIdSnmpConfigMutationOptions<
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

export function getDataSourcesDellSwitchesQueryKey() {
  return ['data-sources', '/data-sources/dell-switches'] as const
}

export function getDataSourcesDellSwitchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['data-sources']['dell-switches']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesDellSwitchesQueryKey>
  >({
    queryKey: getDataSourcesDellSwitchesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']['dell-switches'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesDellSwitches<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesDellSwitchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['dell-switches']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataSourcesDellSwitchesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostDataSourcesDellSwitchesMutationKey() {
  return ['data-sources', '/data-sources/dell-switches', 'POST'] as const
}

export function getPostDataSourcesDellSwitchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesDellSwitchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['dell-switches'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesDellSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[0]
          options?: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataSourcesDellSwitchesMutationOptions<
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

export function getDataSourcesDellSwitchesIdQueryKey(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
) {
  return ['data-sources', '/data-sources/dell-switches/{id}', params] as const
}

export function getDataSourcesDellSwitchesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesDellSwitchesIdQueryKey>
  >({
    queryKey: getDataSourcesDellSwitchesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesDellSwitchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesDellSwitchesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesDellSwitchesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesDellSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}', 'PUT'] as const
}

export function getPutDataSourcesDellSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['dell-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesDellSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesDellSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['put']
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
    const mutationDefaults = getPutDataSourcesDellSwitchesIdMutationOptions<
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

export function getDeleteDataSourcesDellSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesDellSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['dell-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesDellSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteDataSourcesDellSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']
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
    const mutationDefaults = getDeleteDataSourcesDellSwitchesIdMutationOptions<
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

export function getPostDataSourcesDellSwitchesIdDisableMutationKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesDellSwitchesIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['dell-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesDellSwitchesIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](params)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesDellSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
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
    const mutationDefaults = getPostDataSourcesDellSwitchesIdDisableMutationOptions<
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

export function getPostDataSourcesDellSwitchesIdEnableMutationKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesDellSwitchesIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['dell-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesDellSwitchesIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](params)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesDellSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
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
    const mutationDefaults = getPostDataSourcesDellSwitchesIdEnableMutationOptions<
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

export function getDataSourcesDellSwitchesIdSnmpConfigQueryKey(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
) {
  return ['data-sources', '/data-sources/dell-switches/{id}/snmp-config', params] as const
}

export function getDataSourcesDellSwitchesIdSnmpConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesDellSwitchesIdSnmpConfigQueryKey>
  >({
    queryKey: getDataSourcesDellSwitchesIdSnmpConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](params)
        ['snmp-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesDellSwitchesIdSnmpConfig<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesDellSwitchesIdSnmpConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesDellSwitchesIdSnmpConfigQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesDellSwitchesIdSnmpConfigMutationKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}/snmp-config', 'PUT'] as const
}

export function getPutDataSourcesDellSwitchesIdSnmpConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['dell-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesDellSwitchesIdSnmpConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['dell-switches'](params)
        ['snmp-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesDellSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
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
    const mutationDefaults = getPutDataSourcesDellSwitchesIdSnmpConfigMutationOptions<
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

export function getDataSourcesHpovManagersQueryKey() {
  return ['data-sources', '/data-sources/hpov-managers'] as const
}

export function getDataSourcesHpovManagersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['data-sources']['hpov-managers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesHpovManagersQueryKey>
  >({
    queryKey: getDataSourcesHpovManagersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']['hpov-managers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesHpovManagers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesHpovManagersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['hpov-managers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataSourcesHpovManagersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostDataSourcesHpovManagersMutationKey() {
  return ['data-sources', '/data-sources/hpov-managers', 'POST'] as const
}

export function getPostDataSourcesHpovManagersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesHpovManagersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['hpov-managers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesHpovManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[0]
          options?: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataSourcesHpovManagersMutationOptions<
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

export function getDataSourcesHpovManagersIdQueryKey(
  params: Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
) {
  return ['data-sources', '/data-sources/hpov-managers/{id}', params] as const
}

export function getDataSourcesHpovManagersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
  options?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesHpovManagersIdQueryKey>
  >({
    queryKey: getDataSourcesHpovManagersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['hpov-managers'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesHpovManagersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesHpovManagersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesHpovManagersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesHpovManagersIdMutationKey() {
  return ['data-sources', '/data-sources/hpov-managers/{id}', 'PUT'] as const
}

export function getPutDataSourcesHpovManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['hpov-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesHpovManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpov-managers'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesHpovManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']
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
    const mutationDefaults = getPutDataSourcesHpovManagersIdMutationOptions<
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

export function getDeleteDataSourcesHpovManagersIdMutationKey() {
  return ['data-sources', '/data-sources/hpov-managers/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesHpovManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['hpov-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesHpovManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpov-managers'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteDataSourcesHpovManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']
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
    const mutationDefaults = getDeleteDataSourcesHpovManagersIdMutationOptions<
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

export function getPostDataSourcesHpovManagersIdDisableMutationKey() {
  return ['data-sources', '/data-sources/hpov-managers/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesHpovManagersIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['hpov-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesHpovManagersIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpov-managers'](params)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesHpovManagersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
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
    const mutationDefaults = getPostDataSourcesHpovManagersIdDisableMutationOptions<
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

export function getPostDataSourcesHpovManagersIdEnableMutationKey() {
  return ['data-sources', '/data-sources/hpov-managers/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesHpovManagersIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['hpov-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesHpovManagersIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpov-managers'](params)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesHpovManagersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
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
    const mutationDefaults = getPostDataSourcesHpovManagersIdEnableMutationOptions<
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

export function getDataSourcesHpvcManagersQueryKey() {
  return ['data-sources', '/data-sources/hpvc-managers'] as const
}

export function getDataSourcesHpvcManagersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['data-sources']['hpvc-managers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesHpvcManagersQueryKey>
  >({
    queryKey: getDataSourcesHpvcManagersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']['hpvc-managers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesHpvcManagers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesHpvcManagersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['hpvc-managers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataSourcesHpvcManagersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostDataSourcesHpvcManagersMutationKey() {
  return ['data-sources', '/data-sources/hpvc-managers', 'POST'] as const
}

export function getPostDataSourcesHpvcManagersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesHpvcManagersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['hpvc-managers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesHpvcManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[0]
          options?: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataSourcesHpvcManagersMutationOptions<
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

export function getDataSourcesHpvcManagersIdQueryKey(
  params: Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
) {
  return ['data-sources', '/data-sources/hpvc-managers/{id}', params] as const
}

export function getDataSourcesHpvcManagersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
  options?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesHpvcManagersIdQueryKey>
  >({
    queryKey: getDataSourcesHpvcManagersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['hpvc-managers'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesHpvcManagersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesHpvcManagersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesHpvcManagersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesHpvcManagersIdMutationKey() {
  return ['data-sources', '/data-sources/hpvc-managers/{id}', 'PUT'] as const
}

export function getPutDataSourcesHpvcManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesHpvcManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpvc-managers'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesHpvcManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']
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
    const mutationDefaults = getPutDataSourcesHpvcManagersIdMutationOptions<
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

export function getDeleteDataSourcesHpvcManagersIdMutationKey() {
  return ['data-sources', '/data-sources/hpvc-managers/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesHpvcManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesHpvcManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpvc-managers'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteDataSourcesHpvcManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']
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
    const mutationDefaults = getDeleteDataSourcesHpvcManagersIdMutationOptions<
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

export function getPostDataSourcesHpvcManagersIdDisableMutationKey() {
  return ['data-sources', '/data-sources/hpvc-managers/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesHpvcManagersIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesHpvcManagersIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpvc-managers'](params)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesHpvcManagersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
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
    const mutationDefaults = getPostDataSourcesHpvcManagersIdDisableMutationOptions<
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

export function getPostDataSourcesHpvcManagersIdEnableMutationKey() {
  return ['data-sources', '/data-sources/hpvc-managers/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesHpvcManagersIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['hpvc-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesHpvcManagersIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['hpvc-managers'](params)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesHpvcManagersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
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
    const mutationDefaults = getPostDataSourcesHpvcManagersIdEnableMutationOptions<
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

export function getDataSourcesJuniperSwitchesQueryKey() {
  return ['data-sources', '/data-sources/juniper-switches'] as const
}

export function getDataSourcesJuniperSwitchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['data-sources']['juniper-switches']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesJuniperSwitchesQueryKey>
  >({
    queryKey: getDataSourcesJuniperSwitchesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']['juniper-switches'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesJuniperSwitches<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesJuniperSwitchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['juniper-switches']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataSourcesJuniperSwitchesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostDataSourcesJuniperSwitchesMutationKey() {
  return ['data-sources', '/data-sources/juniper-switches', 'POST'] as const
}

export function getPostDataSourcesJuniperSwitchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesJuniperSwitchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['juniper-switches'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesJuniperSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[0]
          options?: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataSourcesJuniperSwitchesMutationOptions<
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

export function getDataSourcesJuniperSwitchesIdQueryKey(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
) {
  return ['data-sources', '/data-sources/juniper-switches/{id}', params] as const
}

export function getDataSourcesJuniperSwitchesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: Parameters<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesJuniperSwitchesIdQueryKey>
  >({
    queryKey: getDataSourcesJuniperSwitchesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesJuniperSwitchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesJuniperSwitchesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesJuniperSwitchesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesJuniperSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}', 'PUT'] as const
}

export function getPutDataSourcesJuniperSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesJuniperSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesJuniperSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']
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
    const mutationDefaults = getPutDataSourcesJuniperSwitchesIdMutationOptions<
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

export function getDeleteDataSourcesJuniperSwitchesIdMutationKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesJuniperSwitchesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesJuniperSwitchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteDataSourcesJuniperSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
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
    const mutationDefaults = getDeleteDataSourcesJuniperSwitchesIdMutationOptions<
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

export function getPostDataSourcesJuniperSwitchesIdDisableMutationKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesJuniperSwitchesIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesJuniperSwitchesIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](params)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesJuniperSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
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
    const mutationDefaults = getPostDataSourcesJuniperSwitchesIdDisableMutationOptions<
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

export function getPostDataSourcesJuniperSwitchesIdEnableMutationKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesJuniperSwitchesIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesJuniperSwitchesIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](params)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesJuniperSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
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
    const mutationDefaults = getPostDataSourcesJuniperSwitchesIdEnableMutationOptions<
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

export function getDataSourcesJuniperSwitchesIdSnmpConfigQueryKey(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
) {
  return ['data-sources', '/data-sources/juniper-switches/{id}/snmp-config', params] as const
}

export function getDataSourcesJuniperSwitchesIdSnmpConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesJuniperSwitchesIdSnmpConfigQueryKey>
  >({
    queryKey: getDataSourcesJuniperSwitchesIdSnmpConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](params)
        ['snmp-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesJuniperSwitchesIdSnmpConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesJuniperSwitchesIdSnmpConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesJuniperSwitchesIdSnmpConfigQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutDataSourcesJuniperSwitchesIdSnmpConfigMutationKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}/snmp-config', 'PUT'] as const
}

export function getPutDataSourcesJuniperSwitchesIdSnmpConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesJuniperSwitchesIdSnmpConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['juniper-switches'](params)
        ['snmp-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesJuniperSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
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
    const mutationDefaults = getPutDataSourcesJuniperSwitchesIdSnmpConfigMutationOptions<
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

export function getDataSourcesNsxvManagersQueryKey() {
  return ['data-sources', '/data-sources/nsxv-managers'] as const
}

export function getDataSourcesNsxvManagersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['data-sources']['nsxv-managers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesNsxvManagersQueryKey>
  >({
    queryKey: getDataSourcesNsxvManagersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']['nsxv-managers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesNsxvManagers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesNsxvManagersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['nsxv-managers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataSourcesNsxvManagersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostDataSourcesNsxvManagersMutationKey() {
  return ['data-sources', '/data-sources/nsxv-managers', 'POST'] as const
}

export function getPostDataSourcesNsxvManagersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesNsxvManagersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['nsxv-managers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesNsxvManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[0]
          options?: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataSourcesNsxvManagersMutationOptions<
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

export function getDataSourcesNsxvManagersIdQueryKey(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
) {
  return ['data-sources', '/data-sources/nsxv-managers/{id}', params] as const
}

export function getDataSourcesNsxvManagersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesNsxvManagersIdQueryKey>
  >({
    queryKey: getDataSourcesNsxvManagersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesNsxvManagersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesNsxvManagersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesNsxvManagersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesNsxvManagersIdMutationKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}', 'PUT'] as const
}

export function getPutDataSourcesNsxvManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesNsxvManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesNsxvManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']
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
    const mutationDefaults = getPutDataSourcesNsxvManagersIdMutationOptions<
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

export function getDeleteDataSourcesNsxvManagersIdMutationKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesNsxvManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesNsxvManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteDataSourcesNsxvManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']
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
    const mutationDefaults = getDeleteDataSourcesNsxvManagersIdMutationOptions<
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

export function getDataSourcesNsxvManagersIdControllerClusterQueryKey(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
) {
  return ['data-sources', '/data-sources/nsxv-managers/{id}/controller-cluster', params] as const
}

export function getDataSourcesNsxvManagersIdControllerClusterQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesNsxvManagersIdControllerClusterQueryKey>
  >({
    queryKey: getDataSourcesNsxvManagersIdControllerClusterQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](params)
        ['controller-cluster'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesNsxvManagersIdControllerCluster<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['data-sources']['nsxv-managers']
              >['controller-cluster']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesNsxvManagersIdControllerClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesNsxvManagersIdControllerClusterQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutDataSourcesNsxvManagersIdControllerClusterMutationKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}/controller-cluster', 'PUT'] as const
}

export function getPutDataSourcesNsxvManagersIdControllerClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesNsxvManagersIdControllerClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](params)
        ['controller-cluster'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesNsxvManagersIdControllerCluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['data-sources']['nsxv-managers']
              >['controller-cluster']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['data-sources']['nsxv-managers']
            >['controller-cluster']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['data-sources']['nsxv-managers']
            >['controller-cluster']['put']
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
    const mutationDefaults = getPutDataSourcesNsxvManagersIdControllerClusterMutationOptions<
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

export function getPostDataSourcesNsxvManagersIdDisableMutationKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesNsxvManagersIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesNsxvManagersIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](params)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesNsxvManagersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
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
    const mutationDefaults = getPostDataSourcesNsxvManagersIdDisableMutationOptions<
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

export function getPostDataSourcesNsxvManagersIdEnableMutationKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesNsxvManagersIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesNsxvManagersIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['nsxv-managers'](params)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesNsxvManagersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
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
    const mutationDefaults = getPostDataSourcesNsxvManagersIdEnableMutationOptions<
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

export function getDataSourcesPanoramaFirewallsQueryKey() {
  return ['data-sources', '/data-sources/panorama-firewalls'] as const
}

export function getDataSourcesPanoramaFirewallsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['data-sources']['panorama-firewalls']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesPanoramaFirewallsQueryKey>
  >({
    queryKey: getDataSourcesPanoramaFirewallsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']['panorama-firewalls'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesPanoramaFirewalls<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesPanoramaFirewallsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['panorama-firewalls']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesPanoramaFirewallsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostDataSourcesPanoramaFirewallsMutationKey() {
  return ['data-sources', '/data-sources/panorama-firewalls', 'POST'] as const
}

export function getPostDataSourcesPanoramaFirewallsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesPanoramaFirewallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['panorama-firewalls'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesPanoramaFirewalls<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[0]
          options?: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataSourcesPanoramaFirewallsMutationOptions<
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

export function getDataSourcesPanoramaFirewallsIdQueryKey(
  params: Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
) {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}', params] as const
}

export function getDataSourcesPanoramaFirewallsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
  options?: Parameters<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesPanoramaFirewallsIdQueryKey>
  >({
    queryKey: getDataSourcesPanoramaFirewallsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['panorama-firewalls'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesPanoramaFirewallsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesPanoramaFirewallsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesPanoramaFirewallsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesPanoramaFirewallsIdMutationKey() {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}', 'PUT'] as const
}

export function getPutDataSourcesPanoramaFirewallsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesPanoramaFirewallsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['panorama-firewalls'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesPanoramaFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']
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
    const mutationDefaults = getPutDataSourcesPanoramaFirewallsIdMutationOptions<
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

export function getDeleteDataSourcesPanoramaFirewallsIdMutationKey() {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesPanoramaFirewallsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesPanoramaFirewallsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['panorama-firewalls'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteDataSourcesPanoramaFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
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
    const mutationDefaults = getDeleteDataSourcesPanoramaFirewallsIdMutationOptions<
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

export function getPostDataSourcesPanoramaFirewallsIdDisableMutationKey() {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesPanoramaFirewallsIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesPanoramaFirewallsIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['panorama-firewalls'](params)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesPanoramaFirewallsIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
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
    const mutationDefaults = getPostDataSourcesPanoramaFirewallsIdDisableMutationOptions<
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

export function getPostDataSourcesPanoramaFirewallsIdEnableMutationKey() {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesPanoramaFirewallsIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesPanoramaFirewallsIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['panorama-firewalls'](params)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesPanoramaFirewallsIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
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
    const mutationDefaults = getPostDataSourcesPanoramaFirewallsIdEnableMutationOptions<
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

export function getDataSourcesUcsManagersQueryKey() {
  return ['data-sources', '/data-sources/ucs-managers'] as const
}

export function getDataSourcesUcsManagersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['data-sources']['ucs-managers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesUcsManagersQueryKey>
  >({
    queryKey: getDataSourcesUcsManagersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']['ucs-managers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesUcsManagers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesUcsManagersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['ucs-managers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataSourcesUcsManagersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostDataSourcesUcsManagersMutationKey() {
  return ['data-sources', '/data-sources/ucs-managers', 'POST'] as const
}

export function getPostDataSourcesUcsManagersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesUcsManagersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']['ucs-managers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesUcsManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[0]
          options?: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataSourcesUcsManagersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDataSourcesUcsManagersIdQueryKey(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
) {
  return ['data-sources', '/data-sources/ucs-managers/{id}', params] as const
}

export function getDataSourcesUcsManagersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesUcsManagersIdQueryKey>
  >({
    queryKey: getDataSourcesUcsManagersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesUcsManagersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesUcsManagersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesUcsManagersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesUcsManagersIdMutationKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}', 'PUT'] as const
}

export function getPutDataSourcesUcsManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesUcsManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesUcsManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']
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
    const mutationDefaults = getPutDataSourcesUcsManagersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteDataSourcesUcsManagersIdMutationKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesUcsManagersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesUcsManagersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteDataSourcesUcsManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']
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
    const mutationDefaults = getDeleteDataSourcesUcsManagersIdMutationOptions<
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

export function getPostDataSourcesUcsManagersIdDisableMutationKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesUcsManagersIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesUcsManagersIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](params)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesUcsManagersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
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
    const mutationDefaults = getPostDataSourcesUcsManagersIdDisableMutationOptions<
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

export function getPostDataSourcesUcsManagersIdEnableMutationKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesUcsManagersIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesUcsManagersIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](params)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesUcsManagersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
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
    const mutationDefaults = getPostDataSourcesUcsManagersIdEnableMutationOptions<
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

export function getDataSourcesUcsManagersIdSnmpConfigQueryKey(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
) {
  return ['data-sources', '/data-sources/ucs-managers/{id}/snmp-config', params] as const
}

export function getDataSourcesUcsManagersIdSnmpConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesUcsManagersIdSnmpConfigQueryKey>
  >({
    queryKey: getDataSourcesUcsManagersIdSnmpConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](params)
        ['snmp-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesUcsManagersIdSnmpConfig<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesUcsManagersIdSnmpConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesUcsManagersIdSnmpConfigQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesUcsManagersIdSnmpConfigMutationKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}/snmp-config', 'PUT'] as const
}

export function getPutDataSourcesUcsManagersIdSnmpConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesUcsManagersIdSnmpConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        ['ucs-managers'](params)
        ['snmp-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesUcsManagersIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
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
    const mutationDefaults = getPutDataSourcesUcsManagersIdSnmpConfigMutationOptions<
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

export function getDataSourcesVcentersQueryKey() {
  return ['data-sources', '/data-sources/vcenters'] as const
}

export function getDataSourcesVcentersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['data-sources']['vcenters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesVcentersQueryKey>
  >({
    queryKey: getDataSourcesVcentersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources'].vcenters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesVcenters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesVcentersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['data-sources']['vcenters']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataSourcesVcentersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostDataSourcesVcentersMutationKey() {
  return ['data-sources', '/data-sources/vcenters', 'POST'] as const
}

export function getPostDataSourcesVcentersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['data-sources']['vcenters']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['vcenters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesVcentersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources'].vcenters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesVcenters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['data-sources']['vcenters']['post']>[0]
          options?: Parameters<(typeof client)['data-sources']['vcenters']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataSourcesVcentersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDataSourcesVcentersIdQueryKey(
  params: Parameters<(typeof client)['data-sources']['vcenters']>[0],
) {
  return ['data-sources', '/data-sources/vcenters/{id}', params] as const
}

export function getDataSourcesVcentersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['vcenters']>[0],
  options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataSourcesVcentersIdQueryKey>
  >({
    queryKey: getDataSourcesVcentersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['data-sources']
        .vcenters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectDataSourcesVcentersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['data-sources']['vcenters']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataSourcesVcentersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataSourcesVcentersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutDataSourcesVcentersIdMutationKey() {
  return ['data-sources', '/data-sources/vcenters/{id}', 'PUT'] as const
}

export function getPutDataSourcesVcentersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['vcenters']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataSourcesVcentersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources'].vcenters(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutDataSourcesVcentersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['vcenters']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDataSourcesVcentersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteDataSourcesVcentersIdMutationKey() {
  return ['data-sources', '/data-sources/vcenters/{id}', 'DELETE'] as const
}

export function getDeleteDataSourcesVcentersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['vcenters']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataSourcesVcentersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources'].vcenters(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteDataSourcesVcentersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['vcenters']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDataSourcesVcentersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostDataSourcesVcentersIdDisableMutationKey() {
  return ['data-sources', '/data-sources/vcenters/{id}/disable', 'POST'] as const
}

export function getPostDataSourcesVcentersIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['vcenters']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesVcentersIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        .vcenters(params)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesVcentersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['vcenters']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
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
    const mutationDefaults = getPostDataSourcesVcentersIdDisableMutationOptions<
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

export function getPostDataSourcesVcentersIdEnableMutationKey() {
  return ['data-sources', '/data-sources/vcenters/{id}/enable', 'POST'] as const
}

export function getPostDataSourcesVcentersIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['data-sources']['vcenters']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataSourcesVcentersIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['data-sources']
        .vcenters(params)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDataSourcesVcentersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['data-sources']['vcenters']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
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
    const mutationDefaults = getPostDataSourcesVcentersIdEnableMutationOptions<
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

export function getEntitiesClustersQueryKey(
  options?: Parameters<typeof client.entities.clusters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/clusters', keyArgs] as const
}

export function getEntitiesClustersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.clusters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.clusters.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.clusters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.clusters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesClustersQueryKey>
  >({
    queryKey: getEntitiesClustersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.clusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesClusters<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.clusters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.clusters.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.clusters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesClustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.clusters.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesClustersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesClustersIdQueryKey(
  params: Parameters<typeof client.entities.clusters>[0],
  options?: Parameters<ReturnType<typeof client.entities.clusters>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/clusters/{id}', params, keyArgs] as const
}

export function getEntitiesClustersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.clusters>[0],
  options?: Parameters<ReturnType<typeof client.entities.clusters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesClustersIdQueryKey>
  >({
    queryKey: getEntitiesClustersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities
        .clusters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesClustersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entities.clusters>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesClustersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.clusters>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesClustersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEntitiesDatastoresQueryKey(
  options?: Parameters<typeof client.entities.datastores.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/datastores', keyArgs] as const
}

export function getEntitiesDatastoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.datastores.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.datastores.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.datastores.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.datastores.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesDatastoresQueryKey>
  >({
    queryKey: getEntitiesDatastoresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.datastores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesDatastores<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.datastores.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.datastores.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.entities.datastores.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesDatastoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.datastores.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesDatastoresQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesDatastoresIdQueryKey(
  params: Parameters<typeof client.entities.datastores>[0],
  options?: Parameters<ReturnType<typeof client.entities.datastores>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/datastores/{id}', params, keyArgs] as const
}

export function getEntitiesDatastoresIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.datastores>[0],
  options?: Parameters<ReturnType<typeof client.entities.datastores>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesDatastoresIdQueryKey>
  >({
    queryKey: getEntitiesDatastoresIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities
        .datastores(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesDatastoresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entities.datastores>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesDatastoresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.datastores>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesDatastoresIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEntitiesDistributedVirtualPortgroupsQueryKey(
  options?: Parameters<(typeof client.entities)['distributed-virtual-portgroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/distributed-virtual-portgroups', keyArgs] as const
}

export function getEntitiesDistributedVirtualPortgroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.entities)['distributed-virtual-portgroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesDistributedVirtualPortgroupsQueryKey>
  >({
    queryKey: getEntitiesDistributedVirtualPortgroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['distributed-virtual-portgroups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesDistributedVirtualPortgroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesDistributedVirtualPortgroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['distributed-virtual-portgroups']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesDistributedVirtualPortgroupsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getEntitiesDistributedVirtualPortgroupsIdQueryKey(
  params: Parameters<(typeof client.entities)['distributed-virtual-portgroups']>[0],
  options?: Parameters<
    ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/distributed-virtual-portgroups/{id}', params, keyArgs] as const
}

export function getEntitiesDistributedVirtualPortgroupsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['distributed-virtual-portgroups']>[0],
  options?: Parameters<
    ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesDistributedVirtualPortgroupsIdQueryKey>
  >({
    queryKey: getEntitiesDistributedVirtualPortgroupsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['distributed-virtual-portgroups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesDistributedVirtualPortgroupsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['distributed-virtual-portgroups']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesDistributedVirtualPortgroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesDistributedVirtualPortgroupsIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEntitiesDistributedVirtualSwitchesQueryKey(
  options?: Parameters<(typeof client.entities)['distributed-virtual-switches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/distributed-virtual-switches', keyArgs] as const
}

export function getEntitiesDistributedVirtualSwitchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.entities)['distributed-virtual-switches']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesDistributedVirtualSwitchesQueryKey>
  >({
    queryKey: getEntitiesDistributedVirtualSwitchesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['distributed-virtual-switches'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesDistributedVirtualSwitches<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesDistributedVirtualSwitchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['distributed-virtual-switches']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesDistributedVirtualSwitchesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getEntitiesDistributedVirtualSwitchesIdQueryKey(
  params: Parameters<(typeof client.entities)['distributed-virtual-switches']>[0],
  options?: Parameters<
    ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/distributed-virtual-switches/{id}', params, keyArgs] as const
}

export function getEntitiesDistributedVirtualSwitchesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['distributed-virtual-switches']>[0],
  options?: Parameters<
    ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesDistributedVirtualSwitchesIdQueryKey>
  >({
    queryKey: getEntitiesDistributedVirtualSwitchesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['distributed-virtual-switches'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesDistributedVirtualSwitchesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['distributed-virtual-switches']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesDistributedVirtualSwitchesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesDistributedVirtualSwitchesIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEntitiesFirewallRulesQueryKey(
  options?: Parameters<(typeof client.entities)['firewall-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/firewall-rules', keyArgs] as const
}

export function getEntitiesFirewallRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.entities)['firewall-rules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesFirewallRulesQueryKey>
  >({
    queryKey: getEntitiesFirewallRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['firewall-rules'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesFirewallRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesFirewallRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['firewall-rules']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesFirewallRulesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesFirewallRulesIdQueryKey(
  params: Parameters<(typeof client.entities)['firewall-rules']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['firewall-rules']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/firewall-rules/{id}', params, keyArgs] as const
}

export function getEntitiesFirewallRulesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['firewall-rules']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['firewall-rules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesFirewallRulesIdQueryKey>
  >({
    queryKey: getEntitiesFirewallRulesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['firewall-rules'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesFirewallRulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['firewall-rules']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesFirewallRulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['firewall-rules']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesFirewallRulesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEntitiesFirewallsQueryKey(
  options?: Parameters<typeof client.entities.firewalls.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/firewalls', keyArgs] as const
}

export function getEntitiesFirewallsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.firewalls.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.firewalls.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.firewalls.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.firewalls.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesFirewallsQueryKey>
  >({
    queryKey: getEntitiesFirewallsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.firewalls.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesFirewalls<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.firewalls.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.firewalls.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.firewalls.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesFirewallsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.firewalls.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesFirewallsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesFirewallsIdQueryKey(
  params: Parameters<typeof client.entities.firewalls>[0],
  options?: Parameters<ReturnType<typeof client.entities.firewalls>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/firewalls/{id}', params, keyArgs] as const
}

export function getEntitiesFirewallsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.firewalls>[0],
  options?: Parameters<ReturnType<typeof client.entities.firewalls>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesFirewallsIdQueryKey>
  >({
    queryKey: getEntitiesFirewallsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities
        .firewalls(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesFirewallsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entities.firewalls>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesFirewallsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.firewalls>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesFirewallsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEntitiesFlowsQueryKey(
  options?: Parameters<typeof client.entities.flows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/flows', keyArgs] as const
}

export function getEntitiesFlowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.entities.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.flows.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.flows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.flows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesFlowsQueryKey>
  >({
    queryKey: getEntitiesFlowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesFlows<
  TData = Extract<Awaited<ReturnType<typeof client.entities.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.flows.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.flows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.flows.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesFlowsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesFlowsIdQueryKey(
  params: Parameters<typeof client.entities.flows>[0],
  options?: Parameters<ReturnType<typeof client.entities.flows>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/flows/{id}', params, keyArgs] as const
}

export function getEntitiesFlowsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.flows>[0],
  options?: Parameters<ReturnType<typeof client.entities.flows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesFlowsIdQueryKey>
  >({
    queryKey: getEntitiesFlowsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities
        .flows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesFlowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entities.flows>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesFlowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.flows>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesFlowsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getEntitiesFoldersQueryKey(
  options?: Parameters<typeof client.entities.folders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/folders', keyArgs] as const
}

export function getEntitiesFoldersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.entities.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.folders.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.folders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.folders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesFoldersQueryKey>
  >({
    queryKey: getEntitiesFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesFolders<
  TData = Extract<Awaited<ReturnType<typeof client.entities.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.folders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.folders.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesFoldersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesFoldersIdQueryKey(
  params: Parameters<typeof client.entities.folders>[0],
  options?: Parameters<ReturnType<typeof client.entities.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/folders/{id}', params, keyArgs] as const
}

export function getEntitiesFoldersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.folders>[0],
  options?: Parameters<ReturnType<typeof client.entities.folders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesFoldersIdQueryKey>
  >({
    queryKey: getEntitiesFoldersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesFoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entities.folders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesFoldersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.folders>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesFoldersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getEntitiesHostsQueryKey(
  options?: Parameters<typeof client.entities.hosts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/hosts', keyArgs] as const
}

export function getEntitiesHostsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.entities.hosts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.hosts.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.hosts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.hosts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesHostsQueryKey>
  >({
    queryKey: getEntitiesHostsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.hosts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesHosts<
  TData = Extract<Awaited<ReturnType<typeof client.entities.hosts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.hosts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.hosts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesHostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.hosts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesHostsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesHostsIdQueryKey(
  params: Parameters<typeof client.entities.hosts>[0],
  options?: Parameters<ReturnType<typeof client.entities.hosts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/hosts/{id}', params, keyArgs] as const
}

export function getEntitiesHostsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.hosts>[0],
  options?: Parameters<ReturnType<typeof client.entities.hosts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesHostsIdQueryKey>
  >({
    queryKey: getEntitiesHostsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities
        .hosts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesHostsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entities.hosts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesHostsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.hosts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesHostsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getEntitiesIpSetsQueryKey(
  options?: Parameters<(typeof client.entities)['ip-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/ip-sets', keyArgs] as const
}

export function getEntitiesIpSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.entities)['ip-sets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesIpSetsQueryKey>
  >({
    queryKey: getEntitiesIpSetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['ip-sets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesIpSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesIpSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['ip-sets']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesIpSetsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesIpSetsIdQueryKey(
  params: Parameters<(typeof client.entities)['ip-sets']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['ip-sets']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/ip-sets/{id}', params, keyArgs] as const
}

export function getEntitiesIpSetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['ip-sets']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['ip-sets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesIpSetsIdQueryKey>
  >({
    queryKey: getEntitiesIpSetsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['ip-sets'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesIpSetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['ip-sets']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesIpSetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['ip-sets']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesIpSetsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getEntitiesLayer2NetworksQueryKey(
  options?: Parameters<(typeof client.entities)['layer2-networks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/layer2-networks', keyArgs] as const
}

export function getEntitiesLayer2NetworksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.entities)['layer2-networks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesLayer2NetworksQueryKey>
  >({
    queryKey: getEntitiesLayer2NetworksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['layer2-networks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesLayer2Networks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesLayer2NetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['layer2-networks']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesLayer2NetworksQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesLayer2NetworksIdQueryKey(
  params: Parameters<(typeof client.entities)['layer2-networks']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['layer2-networks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/layer2-networks/{id}', params, keyArgs] as const
}

export function getEntitiesLayer2NetworksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['layer2-networks']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['layer2-networks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesLayer2NetworksIdQueryKey>
  >({
    queryKey: getEntitiesLayer2NetworksIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['layer2-networks'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesLayer2NetworksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['layer2-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesLayer2NetworksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['layer2-networks']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesLayer2NetworksIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostEntitiesNamesMutationKey() {
  return ['entities', '/entities/names', 'POST'] as const
}

export function getPostEntitiesNamesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.names.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.entities.names.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.entities.names.post>[0]
      options?: Parameters<typeof client.entities.names.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEntitiesNamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.entities.names.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostEntitiesNames<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.names.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.entities.names.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.entities.names.post>[0]
          options?: Parameters<typeof client.entities.names.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEntitiesNamesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getEntitiesNamesIdQueryKey(
  params: Parameters<typeof client.entities.names>[0],
  options?: Parameters<ReturnType<typeof client.entities.names>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/names/{id}', params, keyArgs] as const
}

export function getEntitiesNamesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.names>[0],
  options?: Parameters<ReturnType<typeof client.entities.names>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesNamesIdQueryKey>
  >({
    queryKey: getEntitiesNamesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities
        .names(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesNamesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entities.names>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesNamesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.names>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesNamesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getEntitiesNsxManagersQueryKey(
  options?: Parameters<(typeof client.entities)['nsx-managers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/nsx-managers', keyArgs] as const
}

export function getEntitiesNsxManagersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.entities)['nsx-managers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesNsxManagersQueryKey>
  >({
    queryKey: getEntitiesNsxManagersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['nsx-managers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesNsxManagers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesNsxManagersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['nsx-managers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesNsxManagersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesNsxManagersIdQueryKey(
  params: Parameters<(typeof client.entities)['nsx-managers']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['nsx-managers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/nsx-managers/{id}', params, keyArgs] as const
}

export function getEntitiesNsxManagersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['nsx-managers']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['nsx-managers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesNsxManagersIdQueryKey>
  >({
    queryKey: getEntitiesNsxManagersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['nsx-managers'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesNsxManagersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['nsx-managers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesNsxManagersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['nsx-managers']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesNsxManagersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEntitiesProblemsQueryKey(
  options?: Parameters<typeof client.entities.problems.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/problems', keyArgs] as const
}

export function getEntitiesProblemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.problems.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.problems.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.problems.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.problems.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesProblemsQueryKey>
  >({
    queryKey: getEntitiesProblemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.problems.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesProblems<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.problems.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.problems.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.problems.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesProblemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.problems.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesProblemsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesProblemsIdQueryKey(
  params: Parameters<typeof client.entities.problems>[0],
  options?: Parameters<ReturnType<typeof client.entities.problems>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/problems/{id}', params, keyArgs] as const
}

export function getEntitiesProblemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.problems>[0],
  options?: Parameters<ReturnType<typeof client.entities.problems>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesProblemsIdQueryKey>
  >({
    queryKey: getEntitiesProblemsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities
        .problems(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesProblemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entities.problems>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesProblemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.problems>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesProblemsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEntitiesSecurityGroupsQueryKey(
  options?: Parameters<(typeof client.entities)['security-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/security-groups', keyArgs] as const
}

export function getEntitiesSecurityGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.entities)['security-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesSecurityGroupsQueryKey>
  >({
    queryKey: getEntitiesSecurityGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['security-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesSecurityGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesSecurityGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['security-groups']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesSecurityGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesSecurityGroupsIdQueryKey(
  params: Parameters<(typeof client.entities)['security-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['security-groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/security-groups/{id}', params, keyArgs] as const
}

export function getEntitiesSecurityGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['security-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['security-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesSecurityGroupsIdQueryKey>
  >({
    queryKey: getEntitiesSecurityGroupsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['security-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesSecurityGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['security-groups']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesSecurityGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['security-groups']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesSecurityGroupsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEntitiesSecurityTagsQueryKey(
  options?: Parameters<(typeof client.entities)['security-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/security-tags', keyArgs] as const
}

export function getEntitiesSecurityTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.entities)['security-tags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesSecurityTagsQueryKey>
  >({
    queryKey: getEntitiesSecurityTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['security-tags'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesSecurityTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesSecurityTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['security-tags']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesSecurityTagsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesSecurityTagsIdQueryKey(
  params: Parameters<(typeof client.entities)['security-tags']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['security-tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/security-tags/{id}', params, keyArgs] as const
}

export function getEntitiesSecurityTagsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['security-tags']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['security-tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesSecurityTagsIdQueryKey>
  >({
    queryKey: getEntitiesSecurityTagsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['security-tags'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesSecurityTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['security-tags']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesSecurityTagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['security-tags']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesSecurityTagsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEntitiesServiceGroupsQueryKey(
  options?: Parameters<(typeof client.entities)['service-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/service-groups', keyArgs] as const
}

export function getEntitiesServiceGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.entities)['service-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesServiceGroupsQueryKey>
  >({
    queryKey: getEntitiesServiceGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['service-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesServiceGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesServiceGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['service-groups']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesServiceGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesServiceGroupsIdQueryKey(
  params: Parameters<(typeof client.entities)['service-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['service-groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/service-groups/{id}', params, keyArgs] as const
}

export function getEntitiesServiceGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['service-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['service-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesServiceGroupsIdQueryKey>
  >({
    queryKey: getEntitiesServiceGroupsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['service-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesServiceGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['service-groups']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesServiceGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['service-groups']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesServiceGroupsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEntitiesServicesQueryKey(
  options?: Parameters<typeof client.entities.services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/services', keyArgs] as const
}

export function getEntitiesServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.services.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesServicesQueryKey>
  >({
    queryKey: getEntitiesServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.entities.services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.services.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.services.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesServicesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesServicesIdQueryKey(
  params: Parameters<typeof client.entities.services>[0],
  options?: Parameters<ReturnType<typeof client.entities.services>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/services/{id}', params, keyArgs] as const
}

export function getEntitiesServicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.services>[0],
  options?: Parameters<ReturnType<typeof client.entities.services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesServicesIdQueryKey>
  >({
    queryKey: getEntitiesServicesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesServicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entities.services>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesServicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.services>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesServicesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEntitiesVcDatacentersQueryKey(
  options?: Parameters<(typeof client.entities)['vc-datacenters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vc-datacenters', keyArgs] as const
}

export function getEntitiesVcDatacentersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.entities)['vc-datacenters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesVcDatacentersQueryKey>
  >({
    queryKey: getEntitiesVcDatacentersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['vc-datacenters'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesVcDatacenters<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesVcDatacentersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['vc-datacenters']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesVcDatacentersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesVcDatacentersIdQueryKey(
  params: Parameters<(typeof client.entities)['vc-datacenters']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vc-datacenters/{id}', params, keyArgs] as const
}

export function getEntitiesVcDatacentersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['vc-datacenters']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesVcDatacentersIdQueryKey>
  >({
    queryKey: getEntitiesVcDatacentersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['vc-datacenters'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesVcDatacentersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['vc-datacenters']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesVcDatacentersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesVcDatacentersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEntitiesVcenterManagersQueryKey(
  options?: Parameters<(typeof client.entities)['vcenter-managers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vcenter-managers', keyArgs] as const
}

export function getEntitiesVcenterManagersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.entities)['vcenter-managers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesVcenterManagersQueryKey>
  >({
    queryKey: getEntitiesVcenterManagersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['vcenter-managers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesVcenterManagers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesVcenterManagersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.entities)['vcenter-managers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesVcenterManagersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesVcenterManagersIdQueryKey(
  params: Parameters<(typeof client.entities)['vcenter-managers']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vcenter-managers/{id}', params, keyArgs] as const
}

export function getEntitiesVcenterManagersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['vcenter-managers']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesVcenterManagersIdQueryKey>
  >({
    queryKey: getEntitiesVcenterManagersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities['vcenter-managers'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesVcenterManagersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.entities)['vcenter-managers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesVcenterManagersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEntitiesVcenterManagersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEntitiesVmknicsQueryKey(
  options?: Parameters<typeof client.entities.vmknics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vmknics', keyArgs] as const
}

export function getEntitiesVmknicsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.entities.vmknics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vmknics.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.vmknics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.vmknics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesVmknicsQueryKey>
  >({
    queryKey: getEntitiesVmknicsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.vmknics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesVmknics<
  TData = Extract<Awaited<ReturnType<typeof client.entities.vmknics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vmknics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.vmknics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesVmknicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.vmknics.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesVmknicsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesVmknicsIdQueryKey(
  params: Parameters<typeof client.entities.vmknics>[0],
  options?: Parameters<ReturnType<typeof client.entities.vmknics>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vmknics/{id}', params, keyArgs] as const
}

export function getEntitiesVmknicsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.vmknics>[0],
  options?: Parameters<ReturnType<typeof client.entities.vmknics>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesVmknicsIdQueryKey>
  >({
    queryKey: getEntitiesVmknicsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities
        .vmknics(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesVmknicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entities.vmknics>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesVmknicsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.vmknics>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesVmknicsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getEntitiesVmsQueryKey(options?: Parameters<typeof client.entities.vms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vms', keyArgs] as const
}

export function getEntitiesVmsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.entities.vms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vms.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.vms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.vms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesVmsQueryKey>
  >({
    queryKey: getEntitiesVmsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.vms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesVms<
  TData = Extract<Awaited<ReturnType<typeof client.entities.vms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vms.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.vms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesVmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.vms.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesVmsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesVmsIdQueryKey(
  params: Parameters<typeof client.entities.vms>[0],
  options?: Parameters<ReturnType<typeof client.entities.vms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vms/{id}', params, keyArgs] as const
}

export function getEntitiesVmsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.vms>[0],
  options?: Parameters<ReturnType<typeof client.entities.vms>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesVmsIdQueryKey>
  >({
    queryKey: getEntitiesVmsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities
        .vms(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesVmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entities.vms>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesVmsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.vms>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesVmsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getEntitiesVnicsQueryKey(
  options?: Parameters<typeof client.entities.vnics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vnics', keyArgs] as const
}

export function getEntitiesVnicsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.entities.vnics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vnics.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.vnics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.vnics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesVnicsQueryKey>
  >({
    queryKey: getEntitiesVnicsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.vnics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesVnics<
  TData = Extract<Awaited<ReturnType<typeof client.entities.vnics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vnics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.vnics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesVnicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.vnics.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesVnicsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitiesVnicsIdQueryKey(
  params: Parameters<typeof client.entities.vnics>[0],
  options?: Parameters<ReturnType<typeof client.entities.vnics>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vnics/{id}', params, keyArgs] as const
}

export function getEntitiesVnicsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.vnics>[0],
  options?: Parameters<ReturnType<typeof client.entities.vnics>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesVnicsIdQueryKey>
  >({
    queryKey: getEntitiesVnicsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities
        .vnics(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitiesVnicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.entities.vnics>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesVnicsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.entities.vnics>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesVnicsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getGroupsApplicationsQueryKey(
  options?: Parameters<typeof client.groups.applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/applications', keyArgs] as const
}

export function getGroupsApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.applications.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.applications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.applications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsApplicationsQueryKey>
  >({
    queryKey: getGroupsApplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGroupsApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.applications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.groups.applications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.applications.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsApplicationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostGroupsApplicationsMutationKey() {
  return ['groups', '/groups/applications', 'POST'] as const
}

export function getPostGroupsApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.applications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.applications.post>[0]
      options?: Parameters<typeof client.groups.applications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGroupsApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.groups.applications.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.groups.applications.post>[0]
          options?: Parameters<typeof client.groups.applications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsApplicationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGroupsApplicationsIdQueryKey(
  params: Parameters<typeof client.groups.applications>[0],
) {
  return ['groups', '/groups/applications/{id}', params] as const
}

export function getGroupsApplicationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.applications>[0],
  options?: Parameters<ReturnType<typeof client.groups.applications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsApplicationsIdQueryKey>
  >({
    queryKey: getGroupsApplicationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups
        .applications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGroupsApplicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups.applications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsApplicationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups.applications>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsApplicationsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteGroupsApplicationsIdMutationKey() {
  return ['groups', '/groups/applications/{id}', 'DELETE'] as const
}

export function getDeleteGroupsApplicationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.applications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsApplicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.applications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGroupsApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups.applications>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups.applications>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGroupsApplicationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGroupsApplicationsIdTiersQueryKey(
  params: Parameters<typeof client.groups.applications>[0],
) {
  return ['groups', '/groups/applications/{id}/tiers', params] as const
}

export function getGroupsApplicationsIdTiersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.applications>[0],
  options?: Parameters<ReturnType<typeof client.groups.applications>['tiers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsApplicationsIdTiersQueryKey>
  >({
    queryKey: getGroupsApplicationsIdTiersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups
        .applications(params)
        .tiers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGroupsApplicationsIdTiers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups.applications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsApplicationsIdTiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups.applications>['tiers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsApplicationsIdTiersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostGroupsApplicationsIdTiersMutationKey() {
  return ['groups', '/groups/applications/{id}/tiers', 'POST'] as const
}

export function getPostGroupsApplicationsIdTiersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsApplicationsIdTiersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.applications(params).tiers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGroupsApplicationsIdTiers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups.applications>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsApplicationsIdTiersMutationOptions<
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

export function getGroupsApplicationsIdTiersTierIdQueryKey(
  params: Parameters<typeof client.groups.applications>[0],
  params2: Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0],
) {
  return ['groups', '/groups/applications/{id}/tiers/{tier-id}', params, params2] as const
}

export function getGroupsApplicationsIdTiersTierIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.applications>[0],
  params2: Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsApplicationsIdTiersTierIdQueryKey>
  >({
    queryKey: getGroupsApplicationsIdTiersTierIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups
        .applications(params)
        .tiers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGroupsApplicationsIdTiersTierId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsApplicationsIdTiersTierIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsApplicationsIdTiersTierIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteGroupsApplicationsIdTiersTierIdMutationKey() {
  return ['groups', '/groups/applications/{id}/tiers/{tier-id}', 'DELETE'] as const
}

export function getDeleteGroupsApplicationsIdTiersTierIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups.applications>[0],
  params2: Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsApplicationsIdTiersTierIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups
        .applications(params)
        .tiers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGroupsApplicationsIdTiersTierId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups.applications>[0],
  params2: () => Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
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
    const mutationDefaults = getDeleteGroupsApplicationsIdTiersTierIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGroupsTiersTierIdQueryKey(params: Parameters<typeof client.groups.tiers>[0]) {
  return ['groups', '/groups/tiers/{tier-id}', params] as const
}

export function getGroupsTiersTierIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.tiers>[0],
  options: Parameters<ReturnType<typeof client.groups.tiers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsTiersTierIdQueryKey>
  >({
    queryKey: getGroupsTiersTierIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups
        .tiers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGroupsTiersTierId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups.tiers>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsTiersTierIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups.tiers>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGroupsTiersTierIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getInfoVersionQueryKey() {
  return ['info', '/info/version'] as const
}

export function getInfoVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.version.get>>['error'], null>,
>(options?: Parameters<typeof client.info.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoVersionQueryKey>
  >({
    queryKey: getInfoVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectInfoVersion<
  TData = Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.version.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.version.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInfoVersionQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getInfraNodesQueryKey() {
  return ['infra', '/infra/nodes'] as const
}

export function getInfraNodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.infra.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.infra.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.infra.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.infra.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfraNodesQueryKey>
  >({
    queryKey: getInfraNodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.infra.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectInfraNodes<
  TData = Extract<Awaited<ReturnType<typeof client.infra.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.infra.nodes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.infra.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfraNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.infra.nodes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInfraNodesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getInfraNodesIdQueryKey(params: Parameters<typeof client.infra.nodes>[0]) {
  return ['infra', '/infra/nodes/{id}', params] as const
}

export function getInfraNodesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.infra.nodes>[0],
  options?: Parameters<ReturnType<typeof client.infra.nodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInfraNodesIdQueryKey>
  >({
    queryKey: getInfraNodesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.infra
        .nodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectInfraNodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.infra.nodes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfraNodesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.infra.nodes>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInfraNodesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostMicroSegRecommendedRulesMutationKey() {
  return ['micro-seg', '/micro-seg/recommended-rules', 'POST'] as const
}

export function getPostMicroSegRecommendedRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[0]
      options?: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMicroSegRecommendedRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['micro-seg']['recommended-rules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMicroSegRecommendedRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[0]
          options?: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMicroSegRecommendedRulesMutationOptions<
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

export function getPostMicroSegRecommendedRulesNsxMutationKey() {
  return ['micro-seg', '/micro-seg/recommended-rules/nsx', 'POST'] as const
}

export function getPostMicroSegRecommendedRulesNsxMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>[0]
      options?: Parameters<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMicroSegRecommendedRulesNsxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['micro-seg']['recommended-rules'].nsx.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMicroSegRecommendedRulesNsx<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>[0]
          options?: Parameters<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMicroSegRecommendedRulesNsxMutationOptions<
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

export function getPostSearchMutationKey() {
  return ['search', '/search', 'POST'] as const
}

export function getPostSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.post>[0]
      options?: Parameters<typeof client.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.search.post>[0]
          options?: Parameters<typeof client.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
