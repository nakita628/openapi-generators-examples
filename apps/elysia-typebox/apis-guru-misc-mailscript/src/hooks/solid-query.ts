import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getActionsKey() {
  return ['actions'] as const
}

export function getAddressesKey() {
  return ['addresses'] as const
}

export function getDaemonsKey() {
  return ['daemons'] as const
}

export function getDomainsKey() {
  return ['domains'] as const
}

export function getInputsKey() {
  return ['inputs'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getSendKey() {
  return ['send'] as const
}

export function getTriggersKey() {
  return ['triggers'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getVerificationsKey() {
  return ['verifications'] as const
}

export function getWorkflowsKey() {
  return ['workflows'] as const
}

export function getWorkspacesKey() {
  return ['workspaces'] as const
}

export function getActionsQueryKey() {
  return ['actions', '/actions'] as const
}

export function getActionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actions.get>>['error'], null>,
>(options?: Parameters<typeof client.actions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionsQueryKey>
  >({
    queryKey: getActionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActions<
  TData = Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.actions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.actions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActionsMutationKey() {
  return ['actions', '/actions', 'POST'] as const
}

export function getPostActionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.actions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.actions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.actions.post>[0]
      options?: Parameters<typeof client.actions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActions<
  TError = Exclude<Awaited<ReturnType<typeof client.actions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.actions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.actions.post>[0]
            options?: Parameters<typeof client.actions.post>[1]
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
    const mutationDefaults = getPostActionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutActionsActionMutationKey() {
  return ['actions', '/actions/{action}', 'PUT'] as const
}

export function getPutActionsActionMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actions>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.actions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.actions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutActionsActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutActionsAction<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.actions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.actions>['put']>[1]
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
    const mutationDefaults = getPutActionsActionMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteActionsActionMutationKey() {
  return ['actions', '/actions/{action}', 'DELETE'] as const
}

export function getDeleteActionsActionMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.actions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.actions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteActionsActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteActionsAction<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.actions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.actions>['delete']>[1]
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
    const mutationDefaults = getDeleteActionsActionMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAddressesQueryKey() {
  return ['addresses', '/addresses'] as const
}

export function getAddressesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(options?: Parameters<typeof client.addresses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesQueryKey>
  >({
    queryKey: getAddressesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.addresses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAddressesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAddressesMutationKey() {
  return ['addresses', '/addresses', 'POST'] as const
}

export function getPostAddressesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.addresses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.addresses.post>[0]
      options?: Parameters<typeof client.addresses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.addresses.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.addresses.post>[0]
            options?: Parameters<typeof client.addresses.post>[1]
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
    const mutationDefaults = getPostAddressesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAddressesAddressMutationKey() {
  return ['addresses', '/addresses/{address}', 'DELETE'] as const
}

export function getDeleteAddressesAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.addresses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.addresses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAddressesAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addresses(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAddressesAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.addresses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.addresses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.addresses>['delete']>[1]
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
    const mutationDefaults = getDeleteAddressesAddressMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAddressesAddressKeysQueryKey(params: Parameters<typeof client.addresses>[0]) {
  return ['addresses', '/addresses/{address}/keys', params] as const
}

export function getAddressesAddressKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: Parameters<ReturnType<typeof client.addresses>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addresses>['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesAddressKeysQueryKey>
  >({
    queryKey: getAddressesAddressKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .addresses(params)
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAddressesAddressKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['keys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.addresses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesAddressKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAddressesAddressKeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAddressesAddressKeysMutationKey() {
  return ['addresses', '/addresses/{address}/keys', 'POST'] as const
}

export function getPostAddressesAddressKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addresses>['keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.addresses>['keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.addresses>['keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAddressesAddressKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addresses(params).keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAddressesAddressKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.addresses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.addresses>['keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.addresses>['keys']['post']>[1]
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
    const mutationDefaults = getPostAddressesAddressKeysMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAddressesAddressKeysKeyQueryKey(
  params: Parameters<typeof client.addresses>[0],
  params2: Parameters<ReturnType<typeof client.addresses>['keys']>[0],
) {
  return ['addresses', '/addresses/{address}/keys/{key}', params, params2] as const
}

export function getAddressesAddressKeysKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  params2: Parameters<ReturnType<typeof client.addresses>['keys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.addresses>['keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesAddressKeysKeyQueryKey>
  >({
    queryKey: getAddressesAddressKeysKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .addresses(params)
        .keys(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAddressesAddressKeysKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.addresses>[0],
  params2: () => Parameters<ReturnType<typeof client.addresses>['keys']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesAddressKeysKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.addresses>['keys']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAddressesAddressKeysKeyQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAddressesAddressKeysKeyMutationKey() {
  return ['addresses', '/addresses/{address}/keys/{key}', 'PUT'] as const
}

export function getPutAddressesAddressKeysKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.addresses>[0],
  params2: Parameters<ReturnType<typeof client.addresses>['keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.addresses>['keys']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.addresses>['keys']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAddressesAddressKeysKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addresses(params).keys(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAddressesAddressKeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.addresses>[0],
  params2: () => Parameters<ReturnType<typeof client.addresses>['keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.addresses>['keys']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.addresses>['keys']>['put']>[1]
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
    const mutationDefaults = getPutAddressesAddressKeysKeyMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAddressesAddressKeysKeyMutationKey() {
  return ['addresses', '/addresses/{address}/keys/{key}', 'DELETE'] as const
}

export function getDeleteAddressesAddressKeysKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.addresses>[0],
  params2: Parameters<ReturnType<typeof client.addresses>['keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.addresses>['keys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.addresses>['keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAddressesAddressKeysKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addresses(params).keys(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAddressesAddressKeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.addresses>[0],
  params2: () => Parameters<ReturnType<typeof client.addresses>['keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['keys']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.addresses>['keys']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.addresses>['keys']>['delete']
            >[1]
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
    const mutationDefaults = getDeleteAddressesAddressKeysKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDaemonsDaemonTokenQueryKey(params: Parameters<typeof client.daemons>[0]) {
  return ['daemons', '/daemons/{daemon}/token', params] as const
}

export function getDaemonsDaemonTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.daemons>['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.daemons>['token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.daemons>[0],
  options?: Parameters<ReturnType<typeof client.daemons>['token']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.daemons>['token']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDaemonsDaemonTokenQueryKey>
  >({
    queryKey: getDaemonsDaemonTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .daemons(params)
        .token.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDaemonsDaemonToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.daemons>['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.daemons>['token']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.daemons>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.daemons>['token']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDaemonsDaemonTokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.daemons>['token']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDaemonsDaemonTokenQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDomainsQueryKey() {
  return ['domains', '/domains'] as const
}

export function getDomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsQueryKey>
  >({
    queryKey: getDomainsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDomainsMutationKey() {
  return ['domains', '/domains', 'POST'] as const
}

export function getPostDomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.domains.post>[0]
      options?: Parameters<typeof client.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.domains.post>[0]
            options?: Parameters<typeof client.domains.post>[1]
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
    const mutationDefaults = getPostDomainsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDomainsVerifyDomainQueryKey(
  params: Parameters<typeof client.domains.verify>[0],
) {
  return ['domains', '/domains/verify/{domain}', params] as const
}

export function getDomainsVerifyDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains.verify>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains.verify>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains.verify>[0],
  options?: Parameters<ReturnType<typeof client.domains.verify>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains.verify>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsVerifyDomainQueryKey>
  >({
    queryKey: getDomainsVerifyDomainQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains
        .verify(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDomainsVerifyDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains.verify>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains.verify>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.domains.verify>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains.verify>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsVerifyDomainQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains.verify>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDomainsVerifyDomainQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostDomainsVerifyDomainMutationKey() {
  return ['domains', '/domains/verify/{domain}', 'POST'] as const
}

export function getPostDomainsVerifyDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains.verify>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domains.verify>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains.verify>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.domains.verify>['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains.verify>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsVerifyDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains.verify(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDomainsVerifyDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains.verify>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.domains.verify>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains.verify>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.domains.verify>['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains.verify>['post']>[1]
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
    const mutationDefaults = getPostDomainsVerifyDomainMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDomainsDomainMutationKey() {
  return ['domains', '/domains/{domain}', 'DELETE'] as const
}

export function getDeleteDomainsDomainMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDomainsDomain<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.domains>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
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
    const mutationDefaults = getDeleteDomainsDomainMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInputsQueryKey(options?: Parameters<typeof client.inputs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inputs', '/inputs', keyArgs] as const
}

export function getInputsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.inputs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inputs.get>>['error'], null>,
>(options?: Parameters<typeof client.inputs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inputs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInputsQueryKey>
  >({
    queryKey: getInputsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inputs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInputs<
  TData = Extract<Awaited<ReturnType<typeof client.inputs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inputs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.inputs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInputsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inputs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInputsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIntegrationsQueryKey() {
  return ['integrations', '/integrations'] as const
}

export function getIntegrationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(options?: Parameters<typeof client.integrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsQueryKey>
  >({
    queryKey: getIntegrationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIntegrationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIntegrationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteIntegrationsIntegrationMutationKey() {
  return ['integrations', '/integrations/{integration}', 'DELETE'] as const
}

export function getDeleteIntegrationsIntegrationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntegrationsIntegrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteIntegrationsIntegration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.integrations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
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
    const mutationDefaults = getDeleteIntegrationsIntegrationMutationOptions<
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

export function getPostSendMutationKey() {
  return ['send', '/send', 'POST'] as const
}

export function getPostSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.send.post>[0]
      options?: Parameters<typeof client.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSend<
  TError = Exclude<Awaited<ReturnType<typeof client.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.send.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.send.post>[0]
            options?: Parameters<typeof client.send.post>[1]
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
    const mutationDefaults = getPostSendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTriggersQueryKey() {
  return ['triggers', '/triggers'] as const
}

export function getTriggersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.triggers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.triggers.get>>['error'], null>,
>(options?: Parameters<typeof client.triggers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.triggers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTriggersQueryKey>
  >({
    queryKey: getTriggersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.triggers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTriggers<
  TData = Extract<Awaited<ReturnType<typeof client.triggers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.triggers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.triggers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTriggersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.triggers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTriggersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTriggersMutationKey() {
  return ['triggers', '/triggers', 'POST'] as const
}

export function getPostTriggersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.triggers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.triggers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.triggers.post>[0]
      options?: Parameters<typeof client.triggers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.triggers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTriggers<
  TError = Exclude<Awaited<ReturnType<typeof client.triggers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.triggers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.triggers.post>[0]
            options?: Parameters<typeof client.triggers.post>[1]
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
    const mutationDefaults = getPostTriggersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutTriggersTriggerMutationKey() {
  return ['triggers', '/triggers/{trigger}', 'PUT'] as const
}

export function getPutTriggersTriggerMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.triggers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.triggers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.triggers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.triggers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.triggers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTriggersTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.triggers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTriggersTrigger<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.triggers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.triggers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.triggers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.triggers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.triggers>['put']>[1]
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
    const mutationDefaults = getPutTriggersTriggerMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTriggersTriggerMutationKey() {
  return ['triggers', '/triggers/{trigger}', 'DELETE'] as const
}

export function getDeleteTriggersTriggerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.triggers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.triggers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.triggers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.triggers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.triggers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTriggersTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.triggers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTriggersTrigger<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.triggers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.triggers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.triggers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.triggers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.triggers>['delete']>[1]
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
    const mutationDefaults = getDeleteTriggersTriggerMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserQueryKey() {
  return ['user', '/user'] as const
}

export function getUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: Parameters<typeof client.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserQueryKey>
  >({
    queryKey: getUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutUserMutationKey() {
  return ['user', '/user', 'PUT'] as const
}

export function getPutUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.put>[0]
      options?: Parameters<typeof client.user.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.put>[0]
            options?: Parameters<typeof client.user.put>[1]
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
    const mutationDefaults = getPutUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVerificationsQueryKey() {
  return ['verifications', '/verifications'] as const
}

export function getVerificationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.verifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.get>>['error'], null>,
>(options?: Parameters<typeof client.verifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.verifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVerificationsQueryKey>
  >({
    queryKey: getVerificationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.verifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVerifications<
  TData = Extract<Awaited<ReturnType<typeof client.verifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.verifications.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVerificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.verifications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVerificationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostVerificationsMutationKey() {
  return ['verifications', '/verifications', 'POST'] as const
}

export function getPostVerificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.verifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.verifications.post>[0]
      options?: Parameters<typeof client.verifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVerifications<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.verifications.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.verifications.post>[0]
            options?: Parameters<typeof client.verifications.post>[1]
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
    const mutationDefaults = getPostVerificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVerificationsVerificationVerifyMutationKey() {
  return ['verifications', '/verifications/{verification}/verify', 'POST'] as const
}

export function getPostVerificationsVerificationVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.verifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.verifications>['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.verifications>['verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.verifications>['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerificationsVerificationVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verifications(params).verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVerificationsVerificationVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.verifications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verifications>['verify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.verifications>['verify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.verifications>['verify']['post']>[1]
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
    const mutationDefaults = getPostVerificationsVerificationVerifyMutationOptions<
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

export function getWorkflowsQueryKey() {
  return ['workflows', '/workflows'] as const
}

export function getWorkflowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(options?: Parameters<typeof client.workflows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsQueryKey>
  >({
    queryKey: getWorkflowsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workflows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWorkflowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workflows.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWorkflowsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostWorkflowsMutationKey() {
  return ['workflows', '/workflows', 'POST'] as const
}

export function getPostWorkflowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workflows.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workflows.post>[0]
      options?: Parameters<typeof client.workflows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkflowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.workflows.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.workflows.post>[0]
            options?: Parameters<typeof client.workflows.post>[1]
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
    const mutationDefaults = getPostWorkflowsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWorkflowsSetMutationKey() {
  return ['workflows', '/workflows/set', 'POST'] as const
}

export function getPostWorkflowsSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.set.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workflows.set.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workflows.set.post>[0]
      options?: Parameters<typeof client.workflows.set.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkflowsSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows.set.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWorkflowsSet<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.set.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.workflows.set.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.workflows.set.post>[0]
            options?: Parameters<typeof client.workflows.set.post>[1]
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
    const mutationDefaults = getPostWorkflowsSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutWorkflowsWorkflowMutationKey() {
  return ['workflows', '/workflows/{workflow}', 'PUT'] as const
}

export function getPutWorkflowsWorkflowMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workflows>['put']>[0]
      options?: Parameters<ReturnType<typeof client.workflows>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkflowsWorkflowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutWorkflowsWorkflow<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workflows>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workflows>['put']>[0]
            options?: Parameters<ReturnType<typeof client.workflows>['put']>[1]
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
    const mutationDefaults = getPutWorkflowsWorkflowMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteWorkflowsWorkflowMutationKey() {
  return ['workflows', '/workflows/{workflow}', 'DELETE'] as const
}

export function getDeleteWorkflowsWorkflowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workflows>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.workflows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkflowsWorkflowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWorkflowsWorkflow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workflows>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.workflows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.workflows>['delete']>[1]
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
    const mutationDefaults = getDeleteWorkflowsWorkflowMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWorkspacesQueryKey() {
  return ['workspaces', '/workspaces'] as const
}

export function getWorkspacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(options?: Parameters<typeof client.workspaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesQueryKey>
  >({
    queryKey: getWorkspacesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaces<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspacesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workspaces.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWorkspacesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.workspaces.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.workspaces.post>[0]
            options?: Parameters<typeof client.workspaces.post>[1]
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
    const mutationDefaults = getPostWorkspacesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
